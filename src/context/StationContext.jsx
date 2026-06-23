import  { createContext, useState, useEffect } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const StationContext = createContext();

export const StationProvider = ({ children }) => {
  const [activeStationId, setActiveStationId] = useState('radio1');
  
  // Realistic mock data matching the exact payload schema planned for Firebase RTDB
const [stationsData, setStationsData] = useState({
    radio1: {
      metadata: { name: "Radio 1 Broadcast Tower", location: "MBC Mpingwe Site", status: "online" },
      power: { voltage: 228.4, current: 12.6, activePower: 2877, frequency: 50.1, powerFactor: 0.95, gridState: "stable" },
      fuel: { levelLiters: 420.5, percentage: 84.1, consumptionRate: 4.2 },
      control: { relay1: true, relay2: false, safeReset: false },
      network: { rssi: -65, quality: "excellent" },
      // Added 6 hours of tracking parameters:
      history: [
        { time: "14:00", voltage: 220, fuel: 85.2 },
        { time: "15:00", voltage: 224, fuel: 85.0 },
        { time: "16:00", voltage: 218, fuel: 84.7 },
        { time: "17:00", voltage: 230, fuel: 84.5 },
        { time: "18:00", voltage: 226, fuel: 84.3 },
        { time: "19:00", voltage: 228.4, fuel: 84.1 }
      ]
    },
    radio2: {
      metadata: { name: "Radio 2 Broadcast Tower", location: "MBC Mpingwe Site", status: "online" },
      power: { voltage: 215.2, current: 14.1, activePower: 3034, frequency: 49.8, powerFactor: 0.92, gridState: "unstable" },
      fuel: { levelLiters: 150.0, percentage: 30.0, consumptionRate: 5.1 },
      control: { relay1: true, relay2: true, safeReset: false },
      network: { rssi: -82, quality: "fair" },
      history: [
        { time: "14:00", voltage: 210, fuel: 34.1 },
        { time: "15:00", voltage: 198, fuel: 33.2 },
        { time: "16:00", voltage: 220, fuel: 32.4 },
        { time: "17:00", voltage: 205, fuel: 31.5 },
        { time: "18:00", voltage: 212, fuel: 30.8 },
        { time: "19:00", voltage: 215.2, fuel: 30.0 }
      ]
    },
    zodiac: {
      metadata: { name: "Zodiac Station Tower", location: "MBC Mpingwe Site", status: "alert" },
      power: { voltage: 180.5, current: 0.0, activePower: 0, frequency: 42.1, powerFactor: 0.00, gridState: "outage" },
      fuel: { levelLiters: 45.2, percentage: 9.0, consumptionRate: 0.0 },
      control: { relay1: false, relay2: false, safeReset: true },
      network: { rssi: -95, quality: "poor" },
      history: [
        { time: "14:00", voltage: 220, fuel: 12.5 },
        { time: "15:00", voltage: 215, fuel: 11.2 },
        { time: "16:00", voltage: 140, fuel: 10.1 },
        { time: "17:00", voltage: 0, fuel: 9.8 },
        { time: "18:00", voltage: 175, fuel: 9.3 },
        { time: "19:00", voltage: 180.5, fuel: 9.0 }
      ]
    }
  });
  
  const colorProfiles = {
    radio1: { hex: '#10b981', glow: 'rgba(16, 185, 129, 0.12)' },
    radio2: { hex: '#f97316', glow: 'rgba(249, 115, 22, 0.12)' },
    zodiac: { hex: '#ef4444', glow: 'rgba(239, 68, 68, 0.12)' }
  };

  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = colorProfiles[activeStationId];
    if (currentTheme) {
      root.style.setProperty('--station-accent', currentTheme.hex);
      root.style.setProperty('--station-accent-glow', currentTheme.glow);
    }
  }, [activeStationId]);

  // A tiny function to simulate updating a relay state remotely from our dashboard dashboard
  const toggleRelay = (stationId, relayKey) => {
    setStationsData(prev => ({
      ...prev,
      [stationId]: {
        ...prev[stationId],
        control: {
          ...prev[stationId].control,
          [relayKey]: !prev[stationId].control[relayKey]
        }
      }
    }));
  };

  return (
    <StationContext.Provider value={{
      activeStationId,
      setActiveStationId,
      activeData: stationsData[activeStationId], // Directly serving the data of the isolated active target
      allStations: stationsData,
      toggleRelay,
      currentAccent: colorProfiles[activeStationId].hex
    }}>
      {children}
    </StationContext.Provider>
  );
};