/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de colores del Oriente (Verdes)
        'primary-green': '#0A5C36',
        'secondary-green': '#1E8449',
        'accent-green': '#27AE60',
        'light-green': '#D4EFDF',
        
        // Neutrales
        'dark-gray': '#1A1A1A',
        'medium-gray': '#666666',
        'light-gray': '#F5F5F5',
        
        // Estados
        'success': '#2ECC71',
        'warning': '#F39C12',
        'error': '#E74C3C',
        'info': '#3498DB',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'heading': ['Poppins', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 10px 25px rgba(0, 0, 0, 0.05)',
        'medium': '0 15px 35px rgba(0, 0, 0, 0.1)',
        'hard': '0 20px 40px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 3s infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}