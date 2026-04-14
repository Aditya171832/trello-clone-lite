export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#050816",     // deep dark
        secondary: "#0f172a",   // card bg
        neonBlue: "#00f5ff",
        neonPink: "#ff00ff",
        neonPurple: "#8b5cf6",
        textMain: "#e0f7ff",
      },
      boxShadow: {
        neon: "0 0 10px #00f5ff, 0 0 20px #00f5ff",
        neonPink: "0 0 10px #ff00ff, 0 0 20px #ff00ff",
      }
    },
  },
  plugins: [],
};
