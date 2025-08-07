// tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // blue-600
        accent: "#06b6d4",  // cyan-500
        bg: "#f9fafb",      // light gray bg
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'], // 👈️ more professional
      }
    },
  },
  plugins: [],
};
