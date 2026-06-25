import { createContext, useState, useEffect } from 'react';
import { ref, onValue, update } from "firebase/database";
import { db } from "../config/firebase"; 


// eslint-disable-next-line react-refresh/only-export-components
export const StationContext = createContext();

export const StationProvider = ({ children }) => {
  const [activeStationId, setActiveStationId] = useState('radio1');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [stationsData, setStationsData] = useState({});

  const colorProfiles = {
    radio1: { hex: '#10b981', glow: 'rgba(16, 185, 129, 0.12)' },
    radio2: { hex: '#f97316', glow: 'rgba(249, 115, 22, 0.12)' },
    zodiac: { hex: '#ef4444', glow: 'rgba(239, 68, 68, 0.12)' }
  };


  useEffect(() => {
    const stationsRef = ref(db, "stations");
    const unsubscribe = onValue(
      stationsRef,
      (snapshot) => {
        const cloudData = snapshot.val();
        setStationsData(cloudData || {});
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

  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = colorProfiles[activeStationId];
    if (currentTheme) {
      root.style.setProperty('--station-accent', currentTheme.hex);
      root.style.setProperty('--station-accent-glow', currentTheme.glow);
    }
  }, [activeStationId]);


  const toggleRelay = async (stationId, relayKey) => {
    const currentBoolean = stationsData[stationId]?.control?.[relayKey];
    setStationsData(prev => ({
      ...prev,
      [stationId]: {
        ...prev[stationId],
        control: { ...prev[stationId]?.control, [relayKey]: !currentBoolean }
      }
    }));
    try {
      await update(ref(db, `stations/${stationId}/control`), {
        [relayKey]: !currentBoolean
      });
    } catch (err) {
      console.error("Downlink transmission command failed:", err);
      setStationsData(prev => ({
        ...prev,
        [stationId]: {
          ...prev[stationId],
          control: { ...prev[stationId]?.control, [relayKey]: currentBoolean }
        }
      }));
    }
  };
  
  const activeData = stationsData[activeStationId] ?? null;
  const currentAccent = colorProfiles[activeStationId]?.hex ?? null;
  return (
    <StationContext.Provider value={{
      activeStationId,
      setActiveStationId,
      activeData,
      allStations: stationsData,
      toggleRelay,
      loading,
      error,
      currentAccent
    }}>
      {children}
    </StationContext.Provider>
  );
};