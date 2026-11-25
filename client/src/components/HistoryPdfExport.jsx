import { useState, useContext } from 'react';
import { StationContext } from '../context/StationContext';
import { METRICS, TABS, RADIO1_FREQUENCY, metricName } from './historyMetrics';

const MAX_EXPORT_ROWS = 1000;

const toNum = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : NaN);
const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : '--');

function drawChart(doc, { x, y, w, h, rows, left, right }) {
  const padL = 12;
  const padR = 12;
  const padT = 10;
  const padB = 9;
  const px = x + padL;
  const pw = w - padL - padR;
  const py = y + padT;
  const ph = h - padT - padB;
  const n = rows.length;

  doc.setDrawColor('#e2e8f0');
  doc.setLineWidth(0.3);
  doc.roundedRect(x, y, w, h, 2, 2, 'S');

  const series = [left, right].map((key) => {
    const m = METRICS[key];
    const vals = rows.map((r) => toNum(r[key]));
    const finite = vals.filter(Number.isFinite);
    let [lo, hi] = m.domain ?? (finite.length ? [Math.min(...finite), Math.max(...finite)] : [0, 1]);
    if (!m.domain) {
      if (lo === hi) {
        lo -= 1;
        hi += 1;
      }
      const pad = (hi - lo) * 0.1;
      lo -= pad;
      hi += pad;
    }
    return { key, m, vals, lo, hi };
  });

  // Legend
  doc.setFontSize(7);
  let lx = px;
  series.forEach((s) => {
    doc.setDrawColor(s.m.color);
    doc.setLineWidth(0.8);
    doc.line(lx, y + 5, lx + 6, y + 5);
    doc.setTextColor('#475569');
    doc.setFont('courier', 'bold');
    const name = metricName(s.key);
    doc.text(name, lx + 8, y + 6);
    lx += 8 + doc.getTextWidth(name) + 8;
  });

  const ticks = 4;
  doc.setFont('courier', 'normal');
  doc.setFontSize(6.5);
  for (let i = 0; i <= ticks; i += 1) {
    const gy = py + ph - (ph * i) / ticks;
    doc.setDrawColor('#e2e8f0');
    doc.setLineWidth(0.2);
    doc.line(px, gy, px + pw, gy);
    series.forEach((s, idx) => {
      const v = s.lo + ((s.hi - s.lo) * i) / ticks;
      doc.setTextColor(s.m.color);
      if (idx === 0) doc.text(fmt(v, s.m.decimals), px - 2, gy + 1, { align: 'right' });
      else doc.text(fmt(v, s.m.decimals), px + pw + 2, gy + 1, { align: 'left' });
    });
  }

  const xAt = (i) => (n === 1 ? px + pw / 2 : px + (pw * i) / (n - 1));

  // Lines and dots
  series.forEach((s) => {
    doc.setDrawColor(s.m.color);
    doc.setFillColor(s.m.color);
    doc.setLineWidth(0.6);
    let prev = null;
    s.vals.forEach((v, i) => {
      if (!Number.isFinite(v)) {
        prev = null;
        return;
      }
      const X = xAt(i);
      const ratio = Math.min(Math.max((v - s.lo) / (s.hi - s.lo), 0), 1);
      const Y = py + ph - ratio * ph;
      if (prev) doc.line(prev.X, prev.Y, X, Y);
      if (n <= 60) doc.circle(X, Y, 0.6, 'F');
      prev = { X, Y };
    });
  });

  // Time labels along the bottom
  doc.setTextColor('#64748b');
  const count = Math.min(n, 6);
  for (let k = 0; k < count; k += 1) {
    const i = Math.round((k * (n - 1)) / (count - 1 || 1));
    doc.text(String(rows[i].time ?? ''), xAt(i), py + ph + 5, { align: 'center' });
  }
}

async function buildHistoryPdf({ rows, siteName, channel, tabKey }) {
  const [{ jsPDF }, tableModule] = await Promise.all([import('jspdf'), import('jspdf-autotable')]);
  const autoTable = tableModule.default;

  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 14;
  const CW = W - M * 2;
  const now = new Date();
  const tab = TABS[tabKey];

  // Header band
  doc.setFillColor('#0f172a');
  doc.rect(0, 0, W, 26, 'F');
  doc.setTextColor('#ffffff');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('Historical Parameter Report', M, 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor('#cbd5e1');
  const first = rows[0]?.time ?? '--';
  const last = rows[rows.length - 1]?.time ?? '--';
  const radio = `${channel.name || 'MBC Radio 1'} (${RADIO1_FREQUENCY})`;
  doc.text(`${siteName}  |  ${radio}  |  ${rows.length} readings  |  ${first} to ${last}`, M, 19);
  doc.text(now.toLocaleString(), W - M, 12, { align: 'right' });
  const keys = ['fuel', 'rssi', 'temperature', 'humidity'];
  const gap = 4;
  const bw = (CW - gap * (keys.length - 1)) / keys.length;
  const by = 33;
  keys.forEach((key, i) => {
    const m = METRICS[key];
    const vals = rows.map((r) => toNum(r[key])).filter(Number.isFinite);
    const bx = M + i * (bw + gap);
    doc.setFillColor('#f8fafc');
    doc.setDrawColor('#e2e8f0');
    doc.setLineWidth(0.3);
    doc.roundedRect(bx, by, bw, 24, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor('#64748b');
    const status = key === 'rssi' && channel.status ? `  |  ${String(channel.status).toUpperCase()}` : '';
    doc.text(`${m.label.toUpperCase()}${status}`, bx + 3, by + 5.5);

    if (!vals.length) {
      doc.setFontSize(11);
      doc.setTextColor('#94a3b8');
      doc.text('No data', bx + 3, by + 14);
      return;
    }
    const latest = vals[vals.length - 1];
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    doc.setFontSize(14);
    doc.setTextColor(m.color);
    doc.text(`${fmt(latest, m.decimals)}${m.unit ? ` ${m.unit}` : ''}`, bx + 3, by + 14);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor('#475569');
    doc.text(
      `min ${fmt(Math.min(...vals), m.decimals)}   max ${fmt(Math.max(...vals), m.decimals)}   avg ${fmt(avg, m.decimals)}`,
      bx + 3,
      by + 20
    );
  });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor('#0f172a');
  doc.text(tab.title, M, 65);
  drawChart(doc, { x: M, y: 68, w: CW, h: 68, rows, left: tab.left, right: tab.right });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor('#0f172a');
  doc.text('All readings', M, 145);
  autoTable(doc, {
    startY: 148,
    margin: { left: M, right: M, bottom: 16 },
    head: [['Time', 'Fuel (%)', 'RSSI (dBm)', 'Temp (°C)', 'Humidity (%)']],
    body: rows.map((r) => [
      r.time ?? '--',
      fmt(toNum(r.fuel), 1),
      fmt(toNum(r.rssi), 0),
      fmt(toNum(r.temperature), 1),
      fmt(toNum(r.humidity), 1),
    ]),
    styles: { font: 'helvetica', fontSize: 8, cellPadding: 2, textColor: [15, 23, 42], lineColor: [226, 232, 240] },
    headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    // Right-align the numeric columns, headers included
    didParseCell: (data) => {
      if (data.column.index > 0) data.cell.styles.halign = 'right';
    },
  });

  // Footer on every page
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p += 1) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor('#94a3b8');
    doc.text(siteName, M, H - 8);
    doc.text(`Page ${p} of ${pages}`, W - M, H - 8, { align: 'right' });
  }

  const slug = siteName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site';
  doc.save(`history-${slug}-${now.toISOString().slice(0, 10)}.pdf`);
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

// Reads the active station the same way Header does, then builds the PDF on click.
export default function HistoryPdfExport({ tabKey }) {
  const { activeData } = useContext(StationContext);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState('');

  const history = activeData?.history || [];

  // If the context ever exposes a longer list as `fullHistory`, the PDF uses it
  // and the chart keeps showing the shorter live window.
  const exportRows = (activeData?.fullHistory ?? history).slice(-MAX_EXPORT_ROWS);
  const siteName = activeData?.metadata?.name || 'Selected site';
  const channel = activeData?.channels?.radio1 || {};

  const handleDownload = async () => {
    if (exporting || exportRows.length < 2) return;
    setExporting(true);
    setExportError('');
    try {
      await buildHistoryPdf({ rows: exportRows, siteName, channel, tabKey });
    } catch (err) {
      console.error('PDF export failed:', err);
      setExportError('Could not create the PDF. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <button
        onClick={handleDownload}
        disabled={exporting}
        title={`Download a PDF report (${exportRows.length} readings)`}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-50 hover:text-emerald-700 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
      >
        <DownloadIcon />
        {exporting ? 'Creating PDF…' : 'Download PDF'}
      </button>
      {exportError && <p className="basis-full text-xs font-mono text-rose-600">{exportError}</p>}
    </>
  );
}