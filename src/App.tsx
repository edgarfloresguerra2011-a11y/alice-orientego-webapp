import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import HomeScreen from './screens/HomeScreen'
import RideScreen from './screens/RideScreen'
import SafetyScreen from './screens/SafetyScreen'
import ProfileScreen from './screens/ProfileScreen'
import EmergencyButton from './components/EmergencyButton'

function App() {
  const [emergencyMode, setEmergencyMode] = useState(false)

  const handleEmergency = () => {
    setEmergencyMode(true)
    // Lógica de emergencia se activará aquí
    alert('🚨 Modo emergencia activado. Tu ubicación está siendo compartida con contactos de emergencia.')
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-light-green to-white">
        <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/ride" element={<RideScreen />} />
            <Route path="/safety" element={<SafetyScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
          </Routes>
          
          {/* Botón de pánico flotante */}
          <EmergencyButton onClick={handleEmergency} />
          
          {/* Navegación inferior */}
          <Navigation />
        </div>
      </div>
    </Router>
  )
}

export default App