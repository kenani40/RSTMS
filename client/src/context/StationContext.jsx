import { createContext, useState, useEffect } from 'react';
import { ref, onValue, update } from "firebase/database";
import { db } from "../config/firebase";

// eslint-disable-next-line react-refresh/only-export-components
export const StationContext = createContext();

// How many recent telemetry records (per site) to keep for the history
// chart. Firebase gives us the newest N when we ask for limitToLast, but
// since we're filtering by site client-side, we pull a wider window from
// the whole /telemetry collection so we still end up with enough records
// for whichever site is selected.
const CHART_POINTS = 20;
 
export const StationProvider = ({ children }) => {
  const [activeSiteId, setActiveSiteId] = useState('NSANJE_01');
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [telemetryRecords, setTelemetryRecords] = useState([]);
  const [captureRecords, setCaptureRecords] = useState([]);
  const [commands, setCommands] = useState({});

  // MBC Malawi Flag Theme Palette System
  const colorProfiles = {
    overview: { hex: '#00A859', glow: 'rgba(0, 168, 89, 0.2)' },
    radio1: { hex: '#00E676', glow: 'rgba(0, 230, 118, 0.2)' },
    history: { hex: '#E53935', glow: 'rgba(229, 57, 53, 0.2)' }
  };

  // --- Live data subscriptions ---------------------------------------

  useEffect(() => {
    const telemetryRef = ref(db, "telemetry");
    const unsubscribe = onValue(
      telemetryRef,
      (snapshot) => {
        const raw = snapshot.val() || {};
        // Firebase gives us an object keyed by push-ID -- turn it into a
        // plain array, keeping the push key (useful for React list keys
        // and as a stable tiebreaker if receivedAt timestamps collide).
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

  // Placeholder command channel: the frontend writes desired relay states
  // here. The firmware does NOT read this yet -- that's a separate piece
  // of work (the WROOM32 would need to poll or subscribe to this node
  // over GPRS). This just reserves the shape and location so that future
  // work has a stable place to plug into, and so the UI can already show
  // "what was last requested" even before the device can act on it.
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

  // --- Derived data for the active site -------------------------------

  // All records for the currently selected site, oldest first. Sorting by
  // receivedAt (the server-side timestamp) rather than the device's own
  // `timestamp` string, since the device clock isn't guaranteed accurate.
  const siteTelemetry = telemetryRecords
    .filter((r) => r.site === activeSiteId)
    .sort((a, b) => (a.receivedAt ?? 0) - (b.receivedAt ?? 0));

  const siteCaptures = captureRecords
    .filter((r) => r.site === activeSiteId)
    .sort((a, b) => (a.receivedAt ?? 0) - (b.receivedAt ?? 0));

  const latest = siteTelemetry[siteTelemetry.length - 1] || null;
  const previous = siteTelemetry[siteTelemetry.length - 2] || null;
  const latestCapture = siteCaptures[siteCaptures.length - 1] || null;

  // Trend helper: returns 'up' | 'down' | 'flat' | null (null when we
  // don't have two readings yet to compare).
  const trendOf = (field) => {
    if (!latest || !previous) return null;
    const a = latest[field];
    const b = previous[field];
    if (typeof a !== 'number' || typeof b !== 'number') return null;
    if (a > b) return 'up';
    if (a < b) return 'down';
    return 'flat';
  };

  // Last CHART_POINTS readings, shaped for HistoryChart. Only fields we
  // actually have real data for -- no voltage/current/frequency, since
  // the firmware never sends those.
  const history = siteTelemetry.slice(-CHART_POINTS).map((r) => ({
    time: r.receivedAt
      ? new Date(r.receivedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : '',
    temperature: r.temperature,
    humidity: r.humidity,
    fuel: r.fuel,
    rssi: r.rssi,
  }));

  // List of distinct site IDs seen in telemetry, for the Sidebar site
  // picker -- falls back to the currently selected site if nothing has
  // arrived yet, so the picker isn't empty on first load.
  const knownSites = [...new Set(telemetryRecords.map((r) => r.site).filter(Boolean))];
  const allStations = (knownSites.length > 0 ? knownSites : [activeSiteId])
    .reduce((acc, id) => ({ ...acc, [id]: {} }), {});

  // Reserved command channel -- writes intent only, does not confirm the
  // device acted on it. See the comment on the /commands subscription
  // above for why.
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

  // Payload Normalization Engine: only fields with real backing data.
  const activeData = {
    site: activeSiteId,
    metadata: {
      name: `MBC Station ${activeSiteId}`,
      status: latest?.station || "UNKNOWN",
      location: "Nsanje Broadcast Facility, Malawi",
    },
    environment: {
      temperature: latest?.temperature ?? null,
      humidity: latest?.humidity ?? null,
      fuel: latest?.fuel ?? null,
      power: latest?.power ?? "UNKNOWN",
    },
    trends: {
      temperature: trendOf('temperature'),
      humidity: trendOf('humidity'),
      fuel: trendOf('fuel'),
      rssi: trendOf('rssi'),
    },
    // Only one physical radio module exists on the hardware today --
    // no radio2 entry, since there's no second RSSI reading to show.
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