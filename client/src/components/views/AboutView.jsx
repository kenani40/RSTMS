import { useContext } from 'react';
import { StationContext } from '../../context/StationContext';

export default function AboutView() {
  const { activeData } = useContext(StationContext);
  const metadata = activeData?.metadata || {};

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* 1. Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xl shadow-xs">
            MBC
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">MBC Remote Site Telemetry</h1>
            <p className="text-xs font-mono text-slate-500 mt-0.5">
              Malawi Broadcast Corporation • Nsanje FM Site
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-mono font-bold border border-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            System Active
          </span>
        </div>
      </div>

      {/* 2. System Purpose Statement */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
          System Purpose & Objective
        </span>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          The <strong>MBC Remote Satellite Transmission Site Management System (RSTMS)</strong> monitors an
          FM transmitter site over a cellular (SIM800L GSM/GPRS) link, tracking shelter temperature,
          humidity, generator fuel reserve, mains/generator power source, and FM carrier signal strength.
          When the station is confirmed off-air, it automatically alerts site technicians by SMS and phone
          call, and captures a photo of the site via a secondary camera module for later review.
        </p>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          Remote hardware control (relay cycling, MCU reset) is planned but not yet active — the
          controller currently only reports data outward and does not yet listen for commands.
        </p>
      </div>

      {/* 3. Hardware Specs & Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Site Hardware
          </span>
          <dl className="space-y-2.5 text-xs font-mono">
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Site ID:</dt>
              <dd className="font-bold text-slate-900">{metadata.name || 'NSANJE_01'}</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Location:</dt>
              <dd className="font-bold text-slate-900">{metadata.location || 'Nsanje FM Site, Malawi'}</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Main Controller:</dt>
              <dd className="font-bold text-slate-800">ESP32-WROOM-32</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Camera Module:</dt>
              <dd className="font-bold text-slate-800">ESP32-CAM (UART link)</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Cellular Modem:</dt>
              <dd className="font-bold text-slate-800">SIM800L (2G/GPRS)</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Firmware Build:</dt>
              <dd className="font-bold text-emerald-600">v2.3</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Data Path:</dt>
              <dd className="font-bold text-slate-900 text-right">SIM800L → HTTP Relay → Firebase RTDB</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Telemetry Operational Parameters
          </span>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
              <span><strong>FM Carrier Signal:</strong> On-air status derived from SI4703 tuner RSSI reading, 95.40 MHz.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-500 mt-1 shrink-0" />
              <span><strong>Shelter Environment:</strong> Temperature & relative humidity via a DHT22 sensor.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500 mt-1 shrink-0" />
              <span><strong>Power &amp; Fuel:</strong> Mains vs. generator source detection, plus ultrasonic fuel-tank level.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 4. Engineer Standard Operating Procedures (SOP) -- thresholds
          match the firmware's actual #define constants, not estimates. */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          Standard Operating Procedures (SOP) for Site Engineers
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5">
            <div className="font-bold text-slate-900 font-mono">1. Daily Inspection Routine</div>
            <p className="text-slate-600 leading-relaxed">
              Verify shelter temperature stays at or below 40°C and humidity below 85% — these are the
              firmware's alert thresholds. Check generator fuel weekly; an SMS alert fires automatically
              below 20% reserve.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5">
            <div className="font-bold text-slate-900 font-mono">2. Off-Air Response</div>
            <p className="text-slate-600 leading-relaxed">
              The system waits 60 seconds of confirmed off-air signal before alerting, to avoid false
              triggers from brief dips. Once triggered, it sends SMS + a call to both listed technicians
              and captures a site photo automatically.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5">
            <div className="font-bold text-slate-900 font-mono">3. Power Failure Response</div>
            <p className="text-slate-600 leading-relaxed">
              A confirmed 30-second loss of both mains and generator current triggers an SMS + call
              alert. Generator auto-start is detected and reported as an informational SMS, not an
              alarm.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}