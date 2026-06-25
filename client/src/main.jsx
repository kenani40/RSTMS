import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { StationProvider } from './context/StationContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <StationProvider>
        <App />
      </StationProvider>
    </AuthProvider>
  </React.StrictMode>
)