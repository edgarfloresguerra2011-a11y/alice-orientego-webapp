import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navigation: React.FC = () => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', icon: 'fas fa-home', label: 'Inicio' },
    { path: '/ride', icon: 'fas fa-car', label: 'Viajes' },
    { path: '/safety', icon: 'fas fa-shield-alt', label: 'Seguridad' },
    { path: '/profile', icon: 'fas fa-user', label: 'Perfil' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-light-gray shadow-hard z-40">
      <div className="max-w-md mx-auto">
        <div className="flex justify-around items-center py-3">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`bottom-nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <i className={`${item.icon} text-2xl`}></i>
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navigation