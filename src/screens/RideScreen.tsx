import React, { useState } from 'react'
import { motion } from 'framer-motion'

const RideScreen: React.FC = () => {
  const [driver, setDriver] = useState({
    name: 'Carlos M.',
    rating: 4.8,
    car: 'Toyota Corolla 2022',
    plate: 'ABC-123',
    eta: '5 min',
    price: '$12.50'
  })

  const [rideStatus, setRideStatus] = useState('searching') // searching, found, arriving, on_way

  return (
    <div className="p-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary-green">Tu viaje</h1>
          <p className="text-medium-gray">Rastreo en tiempo real</p>
        </div>
        <button className="text-error">
          <i className="fas fa-times text-2xl"></i>
        </button>
      </div>

      {/* Mapa (placeholder) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card h-64 mb-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-light-green to-white flex items-center justify-center">
          <div className="text-center">
            <i className="fas fa-map-marked-alt text-5xl text-secondary-green mb-4"></i>
            <p className="text-medium-gray">Mapa interactivo</p>
            <p className="text-sm text-medium-gray">(Integración con Leaflet Maps)</p>
          </div>
        </div>
        
        {/* Puntos de ruta */}
        <div className="absolute top-6 left-6">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <div className="w-24 h-1 bg-accent-green mx-2"></div>
            <div className="w-3 h-3 bg-error rounded-full"></div>
          </div>
        </div>
      </motion.div>

      {/* Información del conductor */}
      {rideStatus !== 'searching' && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="card mb-6"
        >
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-light-green rounded-full flex items-center justify-center mr-4">
              <i className="fas fa-user text-3xl text-secondary-green"></i>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">{driver.name}</h3>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <i
                      key={i}
                      className={`fas fa-star ${i < Math.floor(driver.rating) ? 'text-warning' : 'text-light-gray'}`}
                    ></i>
                  ))}
                </div>
                <span className="text-medium-gray">{driver.rating}</span>
              </div>
              <p className="text-sm text-medium-gray">{driver.car} • {driver.plate}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-green">{driver.price}</div>
              <p className="text-sm text-medium-gray">Precio estimado</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-light-green rounded-xl">
              <p className="text-sm text-medium-gray">LLega en</p>
              <p className="text-xl font-bold text-primary-green">{driver.eta}</p>
            </div>
            <div className="text-center p-3 bg-light-green rounded-xl">
              <p className="text-sm text-medium-gray">Distancia</p>
              <p className="text-xl font-bold text-primary-green">4.2 km</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Estado del viaje */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="card"
      >
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold">Estado del viaje</h3>
            <div className={`px-3 py-1 rounded-full ${rideStatus === 'searching' ? 'bg-warning/20 text-warning' : 'bg-success/20 text-success'}`}>
              {rideStatus === 'searching' ? 'Buscando...' : 'Conductor asignado'}
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${rideStatus === 'searching' ? 'bg-primary-green text-white' : 'bg-light-green text-primary-green'}`}>
                <i className="fas fa-search"></i>
              </div>
              <div className="flex-1">
                <p className="font-medium">Buscando conductor disponible</p>
                <p className="text-sm text-medium-gray">Verificando en tu zona...</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${rideStatus !== 'searching' ? 'bg-primary-green text-white' : 'bg-light-gray text-medium-gray'}`}>
                <i className="fas fa-user-check"></i>
              </div>
              <div className="flex-1">
                <p className="font-medium">Conductor confirmado</p>
                <p className="text-sm text-medium-gray">Carlos M. aceptó tu viaje</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 bg-light-gray text-medium-gray">
                <i className="fas fa-car"></i>
              </div>
              <div className="flex-1">
                <p className="font-medium text-medium-gray">En camino a tu ubicación</p>
                <p className="text-sm text-medium-gray">Llega en 5 minutos</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setRideStatus(rideStatus === 'searching' ? 'found' : 'searching')}
          className="btn-primary w-full"
        >
          {rideStatus === 'searching' ? 'Buscar conductor' : 'Solicitar viaje'}
        </button>
      </motion.div>
    </div>
  )
}

export default RideScreen