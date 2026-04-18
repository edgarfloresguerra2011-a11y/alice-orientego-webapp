import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const HomeScreen: React.FC = () => {
  const navigate = useNavigate()
  const [location, setLocation] = useState('¿A dónde vas?')
  const [destination, setDestination] = useState('')

  const handleRequestRide = () => {
    if (destination.trim()) {
      navigate('/ride', { state: { destination } })
    }
  }

  const quickDestinations = [
    { icon: 'fas fa-university', label: 'Universidad', time: '15 min' },
    { icon: 'fas fa-shopping-cart', label: 'Centro Comercial', time: '20 min' },
    { icon: 'fas fa-tree', label: 'Parque Nacional', time: '45 min' },
    { icon: 'fas fa-hospital', label: 'Hospital', time: '25 min' },
  ]

  return (
    <div className="p-6 pb-24">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary-green">OrienteGo</h1>
            <p className="text-medium-gray">Transporte seguro del oriente</p>
          </div>
          <div className="relative">
            <div className="w-12 h-12 bg-light-green rounded-full flex items-center justify-center">
              <i className="fas fa-user text-secondary-green text-xl"></i>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white"></div>
          </div>
        </div>
      </motion.header>

      {/* Buscador principal */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="card mb-8"
      >
        <div className="mb-6">
          <label className="block text-sm font-medium text-medium-gray mb-2">
            <i className="fas fa-location-dot text-accent-green mr-2"></i>
            Tu ubicación actual
          </label>
          <div className="input-field flex items-center">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="flex-1 border-none focus:ring-0 p-0"
              placeholder="Ingresa tu ubicación"
            />
            <button className="text-accent-green">
              <i className="fas fa-location-crosshairs"></i>
            </button>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-medium-gray mb-2">
            <i className="fas fa-flag-checkered text-primary-green mr-2"></i>
            Destino
          </label>
          <div className="input-field">
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="¿A dónde quieres ir?"
              className="w-full border-none focus:ring-0 p-0"
            />
          </div>
        </div>

        <button onClick={handleRequestRide} className="btn-primary w-full">
          <i className="fas fa-search mr-2"></i>
          Buscar conductor
        </button>
      </motion.div>

      {/* Destinos rápidos */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <h2 className="text-xl font-bold mb-4 text-dark-gray">Destinos populares</h2>
        <div className="grid grid-cols-2 gap-4">
          {quickDestinations.map((dest, index) => (
            <div
              key={index}
              className="card cursor-pointer hover:shadow-medium transition-shadow"
              onClick={() => setDestination(dest.label)}
            >
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-light-green rounded-lg flex items-center justify-center mr-3">
                  <i className={`${dest.icon} text-secondary-green`}></i>
                </div>
                <div>
                  <h3 className="font-semibold">{dest.label}</h3>
                  <p className="text-sm text-medium-gray">{dest.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Promo de seguridad */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="card bg-gradient-to-r from-primary-green to-secondary-green text-white"
      >
        <div className="flex items-center">
          <div className="mr-4">
            <i className="fas fa-shield-alt text-3xl"></i>
          </div>
          <div>
            <h3 className="font-bold text-lg">Viaje seguro garantizado</h3>
            <p className="text-sm opacity-90">Todos nuestros conductores verificados y rastreo en tiempo real</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default HomeScreen