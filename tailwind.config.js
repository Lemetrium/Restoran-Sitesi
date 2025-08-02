/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class', // 🌙 'media' yerine 'class' ile manuel kontrol
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",    // Mavi (butonlar vb.)
        secondary: "#FACC15",  // Sarı (vurgular)
        accent: "#10B981",     // Yeşil (başarı rengi)
        muted: "#F3F4F6",      // Açık arka plan
        dark: "#1F2937",       // 🌙 Koyu mod arka plan
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
