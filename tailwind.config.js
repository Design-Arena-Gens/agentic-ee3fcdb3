/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0a0f1f",
        neon: "#58d5ff",
        plasma: "#9155ff",
        aurora: "#00f6a3"
      },
      boxShadow: {
        glow: "0 0 20px rgba(88, 213, 255, 0.35)",
        aurora: "0 0 30px rgba(0, 246, 163, 0.25)"
      },
      fontFamily: {
        mono: ["Space Mono", "monospace"]
      },
      animation: {
        pulseSlow: "pulse 4s ease-in-out infinite",
        orbit: "orbit 12s linear infinite"
      },
      keyframes: {
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(4rem) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(4rem) rotate(-360deg)" }
        }
      }
    }
  },
  plugins: []
};
