/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cred: {
          bg: "#0b0b0f",
          card: "#15151c",
          accent: "#d4ff00",
          gold: "#f4e8c1",
          muted: "#9a9aa6"
        }
      },
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        neopop: "6px 6px 0 0 #000",
        glow: "0 0 40px rgba(212,255,0,0.25)"
      }
    },
  },
  plugins: [],
}
