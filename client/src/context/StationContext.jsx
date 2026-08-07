import { createContext, useState, useEffect } from 'react';
import { ref, onValue, update } from "firebase/database";
import { db } from "../config/firebase";

// eslint-disable-next-line react-refresh/only-export-components
export const StationContext = createContext();

export const StationProvider = ({ children }) => {
  const [activeSiteId, setActiveSiteId] = useState('NSANJE_01');
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'radio1' | 'radio2' | 'history'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rawSitesData, setRawSitesData] = useState({});

  // MBC Malawi Flag Theme Palette System
  const colorProfiles = {
    overview: { hex: '#00A859', glow: 'rgba(0, 168, 89, 0.2)' },   // Malawi Emerald Green
    radio1: { hex: '#00E676', glow: 'rgba(0, 230, 118, 0.2)' },     // Radio 1 Signal Accent
    radio2: { hex: '#FFB300', glow: 'rgba(255, 179, 0, 0.2)' },     // Radio 2 Signal Gold Accent
    history: { hex: '#E53935', glow: 'rgba(229, 57, 53, 0.2)' }     // MBC Crimson Red
  };

  useEffect(() => {
    // Synchronize directly with the Firebase '/sites' payload path
    const sitesRef = ref(db, "sites");
    const unsubscribe = onValue(
      sitesRef,
      (snapshot) => {
        const cloudData = snapshot.val();
        setRawSitesData(cloudData || {});
        setError(null);
        setLoading(false);
      },
      (err) => {
        console.error("Firebase sync failed:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Update dynamic CSS theme accent variables when switching active dashboard tabs
  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = colorProfiles[activeTab] || colorProfiles.overview;
    root.style.setProperty('--station-accent', currentTheme.hex);
    root.style.setProperty('--station-accent-glow', currentTheme.glow);
  }, [activeTab]);

  // Command relay output control for hardware reset / main line breakers
  const toggleRelay = async (siteId, relayKey) => {
    const targetSite = siteId || activeSiteId;
    const currentBoolean = rawSitesData[targetSite]?.control?.[relayKey] ?? false;

    setRawSitesData(prev => ({
      ...prev,
      [targetSite]: {
        ...prev[targetSite],
        control: { ...prev[targetSite]?.control, [relayKey]: !currentBoolean }
      }
    }));

    try {
      await update(ref(db, `sites/${targetSite}/control`), {
        [relayKey]: !currentBoolean
      });
    } catch (err) {
      console.error("Downlink command failed:", err);
      setRawSitesData(prev => ({
        ...prev,
        [targetSite]: {
          ...prev[targetSite],
          control: { ...prev[targetSite]?.control, [relayKey]: currentBoolean }
        }
      }));
    }
  };

  // Extract raw site node and fallback safely to structure
  const rawCurrentSite = rawSitesData[activeSiteId] || rawSitesData['NSANJE_01'] || {};
  const latest = rawCurrentSite.latest || rawCurrentSite || {};

  // Payload Normalization Engine: Formats telemetry for unified component rendering
  const activeData = {
    site: rawCurrentSite.site || activeSiteId,
    metadata: {
      name: `MBC Station — ${rawCurrentSite.site || activeSiteId}`,
      status: latest.status || "ON AIR",
      location: "Nsanje Broadcast Facility, Malawi"
    },
    environment: {
      temperature: latest.temperature ?? 28.3,
      humidity: latest.humidity ?? 65.4,
      fuel: latest.fuel ?? 74.2,
      power: latest.power ?? "ESCOM"
    },
    channels: {
      radio1: {
        name: "MBC Radio 1",
        frequency: latest.channels?.radio1?.frequency ?? "98.0 MHz",
        rssi: latest.channels?.radio1?.rssi ?? (latest.rssi ?? 18),
        status: latest.channels?.radio1?.status ?? "OPTIMAL"
      },
      radio2: {
        name: "MBC Radio 2",
        frequency: latest.channels?.radio2?.frequency ?? "91.5 MHz",
        rssi: latest.channels?.radio2?.rssi ?? 12,
        status: latest.channels?.radio2?.status ?? "DEGRADED"
      }
    },
    telemetryHistory: rawCurrentSite.telemetry || [],
    images: rawCurrentSite.images || {},
    control: rawCurrentSite.control || { relay_ch_1: true, relay_ch_2: false }
  };

  return (
    <StationContext.Provider value={{
      activeStationId: activeSiteId,
      setActiveStationId: setActiveSiteId,
      activeSiteId,
      setActiveSiteId,
      activeTab,
      setActiveTab,
      activeData,
      allStations: rawSitesData,
      toggleRelay,
      loading,
      error,
      currentAccent: (colorProfiles[activeTab] || colorProfiles.overview).hex
    }}>
      {children}
    </StationContext.Provider>
  );
};