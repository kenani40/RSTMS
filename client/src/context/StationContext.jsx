import { createContext, useState, useEffect } from 'react';
import { ref, onValue, update } from "firebase/database";
import { db } from "../config/firebase";

// eslint-disable-next-line react-refresh/only-export-components
export const StationContext = createContext();

const CHART_POINTS = 20;
// A capture is attached to the closest chart point, as long as it is within this long of it.
const CAPTURE_MATCH_MS = 3 * 60 * 1000;

export const StationProvider = ({ children }) => {
  const [activeSiteId, setActiveSiteId] = useState('NSANJE_01');
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [telemetryRecords, setTelemetryRecords] = useState([]);
  const [captureRecords, setCaptureRecords] = useState([]);
  const [commands, setCommands] = useState({});

  
  const colorProfiles = {
    overview: { hex: '#00A859', glow: 'rgba(0, 168, 89, 0.2)' },
    radio1: { hex: '#00E676', glow: 'rgba(0, 230, 118, 0.2)' },
    history: { hex: '#E53935', glow: 'rgba(229, 57, 53, 0.2)' }
  };


  useEffect(() => {
    const telemetryRef = ref(db, "telemetry");
    const unsubscribe = onValue(
      telemetryRef,
      (snapshot) => {
        const raw = snapshot.val() || {};
        const records = Object.entries(raw).map(([id, value]) => ({ id, ...value }));
        setTelemetryRecords(records);
        setError(null);
        setLoading(false);
      },
      (err) => {
        console.error("Telemetry sync failed:", err);
        setError(err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const capturesRef = ref(db, "captures");
    const unsubscribe = onValue(capturesRef, (snapshot) => {
      const raw = snapshot.val() || {};
      const records = Object.entries(raw).map(([id, value]) => ({ id, ...value }));
      setCaptureRecords(records);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const commandsRef = ref(db, "commands");
    const unsubscribe = onValue(commandsRef, (snapshot) => {
      setCommands(snapshot.val() || {});
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = colorProfiles[activeTab] || colorProfiles.overview;
    root.style.setProperty('--station-accent', currentTheme.hex);
    root.style.setProperty('--station-accent-glow', currentTheme.glow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const siteTelemetry = telemetryRecords
    .filter((r) => r.site === activeSiteId)
    .sort((a, b) => (a.receivedAt ?? 0) - (b.receivedAt ?? 0));

  const siteCaptures = captureRecords
    .filter((r) => r.site === activeSiteId)
    .sort((a, b) => (a.receivedAt ?? 0) - (b.receivedAt ?? 0));

  const latest = siteTelemetry[siteTelemetry.length - 1] || null;
  const previous = siteTelemetry[siteTelemetry.length - 2] || null;
  const latestCapture = siteCaptures[siteCaptures.length - 1] || null;

  const telemetryValue = (record, field) => {
    if (field === 'fuel') return record?.fuel ?? record?.fuelLevel;
    return record?.[field];
  };

  const trendOf = (field) => {
    if (!latest || !previous) return null;
    const latestValue = telemetryValue(latest, field);
    const previousValue = telemetryValue(previous, field);
    if (latestValue === null || latestValue === undefined || latestValue === ''
      || previousValue === null || previousValue === undefined || previousValue === '') {
      return null;
    }
    const a = Number(latestValue);
    const b = Number(previousValue);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    if (a > b) return 'up';
    if (a < b) return 'down';
    return 'flat';
  };

  const fuelValue = telemetryValue(latest, 'fuel');
  const fuelNumber = Number(fuelValue);
  const fuelTrend = Number.isFinite(fuelNumber)
    ? fuelNumber > 50 ? 'up' : fuelNumber < 50 ? 'down' : 'flat'
    : null;

  const recentTelemetry = siteTelemetry.slice(-CHART_POINTS);

  const history = recentTelemetry.map((r) => ({
    time: r.receivedAt
      ? new Date(r.receivedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : '',
    temperature: telemetryValue(r, 'temperature'),
    humidity: telemetryValue(r, 'humidity'),
    fuel: telemetryValue(r, 'fuel'),
    rssi: telemetryValue(r, 'rssi'),
    captures: [],
  }));

  siteCaptures.forEach((c) => {
    const at = Number(c.receivedAt);
    if (!c.imageUrl || !Number.isFinite(at)) return;
    let best = -1;
    let bestGap = CAPTURE_MATCH_MS;
    recentTelemetry.forEach((r, i) => {
      const gap = Math.abs(Number(r.receivedAt) - at);
      if (gap <= bestGap) {
        best = i;
        bestGap = gap;
      }
    });
    if (best >= 0) {
      history[best].captures.push({
        id: c.id,
        event: c.event,
        power: c.power,
        imageUrl: c.imageUrl,
        receivedAt: at,
      });
    }
  });


  const knownSites = [...new Set(telemetryRecords.map((r) => r.site).filter(Boolean))];
  const allStations = (knownSites.length > 0 ? knownSites : [activeSiteId])
    .reduce((acc, id) => ({ ...acc, [id]: {} }), {});

  const toggleRelay = async (relayKey) => {
    const currentValue = commands[activeSiteId]?.[relayKey] ?? false;
    try {
      await update(ref(db, `commands/${activeSiteId}`), {
        [relayKey]: !currentValue,
        requestedAt: Date.now(),
      });
    } catch (err) {
      console.error("Command write failed:", err);
    }
  };

  const activeData = {
    site: activeSiteId,
    metadata: {
      name: `${activeSiteId}`,
      status: latest?.station || "UNKNOWN",
      location: "Nsanje, Malawi",
    },
    environment: {
      temperature: telemetryValue(latest, 'temperature') ?? null,
      humidity: telemetryValue(latest, 'humidity') ?? null,
      fuel: telemetryValue(latest, 'fuel') ?? null,
      power: latest?.power ?? "UNKNOWN",
    },
    trends: {
      temperature: trendOf('temperature'),
      humidity: trendOf('humidity'),
      fuel: fuelTrend,
      rssi: trendOf('rssi'),
    },

    channels: {
      radio1: {
        name: "MBC Radio 1",
        rssi: latest?.rssi ?? null,
        status: latest?.station ?? "UNKNOWN",
      },
    },
    latestImageUrl: latestCapture?.imageUrl || null,
    latestImageAt: latestCapture?.receivedAt || null,
    history,
    hasEnoughHistory: siteTelemetry.length >= 2,
    relays: commands[activeSiteId] || {},
  };

  return (
    <StationContext.Provider value={{
      activeSiteId,
      setActiveSiteId,
      activeTab,
      setActiveTab,
      activeData,
      allStations,
      toggleRelay,
      loading,
      error,
      currentAccent: (colorProfiles[activeTab] || colorProfiles.overview).hex,
    }}>
      {children}
    </StationContext.Provider>
  );
};