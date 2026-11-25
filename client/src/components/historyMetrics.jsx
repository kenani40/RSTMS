
export const METRICS = {
  fuel: { label: 'Fuel Level', unit: '%', color: '#059669', decimals: 1, domain: [0, 100] },
  rssi: { label: 'RSSI', unit: 'dBm', color: '#e11d48', decimals: 0 },
  temperature: { label: 'Temperature', unit: '°C', color: '#059669', decimals: 1 },
  humidity: { label: 'Humidity', unit: '%', color: '#0284c7', decimals: 1, domain: [0, 100] },
};

export const TABS = {
  fuelSignal: { label: 'Fuel & Signal', left: 'fuel', right: 'rssi', title: 'Fuel level and RSSI' },
  environment: { label: 'Environment (°C/%)', left: 'temperature', right: 'humidity', title: 'Temperature and humidity' },
};
export const DEFAULT_TAB = 'fuelSignal';
export const RADIO1_FREQUENCY = '95.40 MHz';
export const metricName = (key) => {
  const m = METRICS[key];
  return m.unit ? `${m.label} (${m.unit})` : m.label;
};