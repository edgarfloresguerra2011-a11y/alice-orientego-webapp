import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'es' | 'en' | 'qu'
type Translations = Record<string, string>

const translations: Record<Language, Translations> = {
  es: {
    "app_name": "OrienteGo",
    "app_tagline": "Transporte seguro del oriente",
    "home": "Inicio",
    "rides": "Viajes",
    "safety": "Seguridad",
    "profile": "Perfil",
    "emergency_button": "EMERGENCIA",
    "location_active": "Ubicación activa",
    "request_ride": "Solicitar viaje",
    "find_driver": "Buscar conductor",
    "popular_destinations": "Destinos populares",
    "safe_ride_guaranteed": "Viaje seguro garantizado",
    "settings": "Configuración",
    "language": "Idioma",
    "spanish": "Español",
    "english": "Inglés",
    "quechua": "Kichwa",
    "emergency_contacts": "Contactos de emergencia",
    "add_contact": "Agregar contacto",
    "test_emergency": "Probar emergencia",
    "safety_settings": "Configuración de seguridad",
    "share_location": "Compartir ubicación",
    "auto_share": "Compartir automáticamente en viajes",
    "notify_contacts": "Notificar a contactos",
    "sound_alerts": "Alertas de sonido",
    "verified_account": "Cuenta verificada",
    "total_rides": "Viajes completados",
    "km_traveled": "Km recorridos",
    "total_spent": "Total gastado",
    "favorite_drivers": "Conductores favoritos",
    "logout": "Cerrar sesión"
  },
  en: {
    "app_name": "OrienteGo",
    "app_tagline": "Safe transportation from the orient",
    "home": "Home",
    "rides": "Rides",
    "safety": "Safety",
    "profile": "Profile",
    "emergency_button": "EMERGENCY",
    "location_active": "Location active",
    "request_ride": "Request ride",
    "find_driver": "Find driver",
    "popular_destinations": "Popular destinations",
    "safe_ride_guaranteed": "Safe ride guaranteed",
    "settings": "Settings",
    "language": "Language",
    "spanish": "Spanish",
    "english": "English",
    "quechua": "Quechua",
    "emergency_contacts": "Emergency contacts",
    "add_contact": "Add contact",
    "test_emergency": "Test emergency",
    "safety_settings": "Safety settings",
    "share_location": "Share location",
    "auto_share": "Auto-share during rides",
    "notify_contacts": "Notify contacts",
    "sound_alerts": "Sound alerts",
    "verified_account": "Verified account",
    "total_rides": "Completed rides",
    "km_traveled": "Km traveled",
    "total_spent": "Total spent",
    "favorite_drivers": "Favorite drivers",
    "logout": "Logout"
  },
  qu: {
    "app_name": "OrienteGo",
    "app_tagline": "Oriente suyupi alli purina",
    "home": "Qallariy",
    "rides": "Puriykuna",
    "safety": "Harkay",
    "profile": "Sapallay",
    "emergency_button": "UTQAY",
    "location_active": "Tiaykuna kashan",
    "request_ride": "Puriyta mañay",
    "find_driver": "Pusaqta taripay",
    "popular_destinations": "Kawsaq destino",
    "safe_ride_guaranteed": "Alli puriy harkasqa",
    "settings": "Kamachiy",
    "language": "Rimay",
    "spanish": "Kastilla simi",
    "english": "Inlis simi",
    "quechua": "Kichwa",
    "emergency_contacts": "Utqay kontaktokuna",
    "add_contact": "Kontaktota yapay",
    "test_emergency": "Utqay probay",
    "safety_settings": "Harkay kamachiy",
    "share_location": "Tiaykuna rakinakuy",
    "auto_share": "Puriykuna kashaqtin rakinakuy",
    "notify_contacts": "Kontaktokunata willay",
    "sound_alerts": "Sonido willay",
    "verified_account": "Kashasqa cuenta",
    "total_rides": "Tukusqa puriykuna",
    "km_traveled": "Km purisqa",
    "total_spent": "Tukuy gastasqa",
    "favorite_drivers": "Munaysqa pusaqkuna",
    "logout": "Lluqsiy"
  }
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

interface LanguageProviderProps {
  children: ReactNode
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // Intentar detectar idioma del navegador
    const browserLang = navigator.language.split('-')[0]
    if (browserLang === 'es' || browserLang === 'en' || browserLang === 'qu') {
      return browserLang as Language
    }
    return 'es' // Predeterminado español
  })

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  useEffect(() => {
    // Guardar preferencia en localStorage
    localStorage.setItem('preferredLanguage', language)
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}