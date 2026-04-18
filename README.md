# OrienteGo - Transporte Seguro del Oriente

WebApp moderna con capacidad de convertir a APK Android mediante Capacitor.

## 🎨 Características

- **Diseño moderno**: Paleta de colores verdes (inspirada en el oriente)
- **Totalmente responsive**: Funciona en móvil, tablet y desktop
- **Botón de pánico**: Funcionalidad de emergencia con envío de ubicación
- **Rastreo en tiempo real**: Integración con mapas (Leaflet)
- **App nativa**: Convertible a APK Android con Capacitor
- **Deploy instantáneo**: Preparado para Vercel

## 🚀 Cómo ejecutar

### Desarrollo local
```bash
cd orientego-webapp
npm install
npm run dev
```
Abre http://localhost:3000

### Build para producción
```bash
npm run build
```

### Generar APK Android
```bash
npm run android
```

## 🌐 Deploy en Vercel

1. Sube este proyecto a GitHub
2. Conéctalo en Vercel (vercel.com)
3. Configura como:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. ¡Listo! Tu app estará en `https://orientego.vercel.app`

## 📱 Conversión a App Android

1. Instala Capacitor CLI globalmente:
   ```bash
   npm install -g @capacitor/cli
   ```

2. Añade plataforma Android:
   ```bash
   npx cap add android
   ```

3. Construye y sincroniza:
   ```bash
   npm run build
   npx cap sync android
   ```

4. Abre en Android Studio:
   ```bash
   npx cap open android
   ```

5. Genera APK desde Android Studio

## 🛠️ Stack Tecnológico

- **Frontend**: React 19 + TypeScript
- **Estilos**: Tailwind CSS + Framer Motion
- **Routing**: React Router DOM
- **Mapas**: Leaflet + React Leaflet
- **App Nativa**: Capacitor
- **Hosting**: Vercel (web) / Play Store (Android)

## 📁 Estructura del Proyecto

```
orientego-webapp/
├── src/
│   ├── components/     # Componentes reutilizables
│   │   ├── EmergencyButton.tsx
│   │   └── Navigation.tsx
│   ├── screens/        # Pantallas principales
│   │   ├── HomeScreen.tsx
│   │   ├── RideScreen.tsx
│   │   ├── SafetyScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/             # Assets estáticos
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── capacitor.config.ts
└── README.md
```

## 🔐 Funcionalidades de Seguridad

1. **Botón de pánico**: Envía ubicación a contactos de emergencia
2. **Contactos de emergencia**: Gestión de contactos de confianza
3. **Compartir ubicación**: Opcional y controlado por el usuario
4. **Notificaciones push**: Alertas en tiempo real

## 🎯 Próximas Mejoras

- [ ] Integración real con API de geolocalización
- [ ] Conexión con backend para conductores
- [ ] Sistema de pagos integrado
- [ ] Notificaciones push reales
- [ ] iOS app (mediante Capacitor)

---

**Desarrollado por**: Thomas v2026-R1  
**Fecha**: 2026-02-22  
**Inspiración**: Transporte seguro para el oriente ecuatoriano