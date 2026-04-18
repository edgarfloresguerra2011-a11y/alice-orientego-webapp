import React from 'react'
import { motion } from 'framer-motion'
import LanguageSelector from '../components/LanguageSelector'

const ProfileScreen: React.FC = () => {
  const user = {
    name: 'Edison',
    email: 'edison@example.com',
    phone: '+593 99 999 9999',
    memberSince: 'Febrero 2026',
    totalRides: 24,
    rating: 4.9,
  }

  const menuItems = [
    { icon: 'fas fa-history', label: 'Historial de viajes', color: 'text-primary-green' },
    { icon: 'fas fa-wallet', label: 'Métodos de pago', color: 'text-success' },
    { icon: 'fas fa-gift', label: 'Promociones', color: 'text-warning' },
    { icon: 'fas fa-question-circle', label: 'Ayuda y soporte', color: 'text-info' },
    { icon: 'fas fa-cog', label: 'Configuración', color: 'text-medium-gray' },
    { icon: 'fas fa-share-alt', label: 'Invitar amigos', color: 'text-accent-green' },
  ]

  return (
    <div className="p-6 pb-24">
      {/* Header con perfil */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="flex items-center">
          <div className="relative mr-4">
            <div className="w-20 h-20 bg-gradient-to-r from-primary-green to-accent-green rounded-full flex items-center justify-center">
              <i className="fas fa-user text-white text-3xl"></i>
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-success rounded-full border-2 border-white flex items-center justify-center">
              <i className="fas fa-check text-white text-xs"></i>
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-medium-gray">{user.email}</p>
            <div className="flex items-center mt-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-warning"></i>
                ))}
              </div>
              <span className="text-medium-gray ml-2">{user.rating}</span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Estadísticas */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="card mb-8"
      >
        <h3 className="font-bold text-lg mb-4">Tu actividad</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-light-green rounded-xl">
            <div className="text-3xl font-bold text-primary-green">{user.totalRides}</div>
            <p className="text-sm text-medium-gray">Viajes completados</p>
          </div>
          <div className="text-center p-4 bg-light-green rounded-xl">
            <div className="text-3xl font-bold text-accent-green">156</div>
            <p className="text-sm text-medium-gray">Km recorridos</p>
          </div>
          <div className="text-center p-4 bg-light-green rounded-xl">
            <div className="text-3xl font-bold text-success">$245</div>
            <p className="text-sm text-medium-gray">Total gastado</p>
          </div>
          <div className="text-center p-4 bg-light-green rounded-xl">
            <div className="text-3xl font-bold text-info">12</div>
            <p className="text-sm text-medium-gray">Conductores favoritos</p>
          </div>
        </div>
      </motion.div>

      {/* Menú de opciones */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="card mb-8"
      >
        <h3 className="font-bold text-lg mb-6">Opciones</h3>
        <div className="space-y-4">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center p-3 hover:bg-light-green rounded-xl cursor-pointer transition-colors"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${item.color.replace('text-', 'bg-')}/20`}>
                <i className={`${item.icon} ${item.color}`}></i>
              </div>
              <div className="flex-1">
                <h4 className="font-medium">{item.label}</h4>
              </div>
              <i className="fas fa-chevron-right text-medium-gray"></i>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Información de seguridad */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="card bg-gradient-to-r from-primary-green/5 to-accent-green/5 border border-primary-green/20"
      >
        <div className="flex items-start">
          <div className="mr-4">
            <div className="w-12 h-12 bg-primary-green/20 rounded-full flex items-center justify-center">
              <i className="fas fa-shield-alt text-primary-green"></i>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Cuenta verificada</h4>
            <p className="text-medium-gray mb-4">
              Tu cuenta está completamente verificada y protegida. Todos tus datos están encriptados.
            </p>
            <button className="btn-secondary py-2 px-4">
              <i className="fas fa-lock mr-2"></i>
              Ver detalles de seguridad
            </button>
          </div>
        </div>
      </motion.div>

      {/* Selector de idioma */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-8"
      >
        <div className="card">
          <LanguageSelector />
        </div>
      </motion.div>

      {/* Cerrar sesión */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8"
      >
        <button className="w-full py-4 border-2 border-light-gray rounded-xl text-medium-gray hover:border-error hover:text-error transition-colors">
          <i className="fas fa-sign-out-alt mr-2"></i>
          Cerrar sesión
        </button>
      </motion.div>
    </div>
  )
}

export default ProfileScreen