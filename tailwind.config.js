/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C1B18",
        paper: "#FBF7EE",
        line: "#E4DCC8",
        ledger: {
          50: "#EAF3EE",
          100: "#CFE4D8",
          400: "#2E8E6C",
          500: "#1F6F54",
          600: "#195A44",
          700: "#123F30",
          900: "#0C2B21",
        },
        rust: {
          100: "#F1DAD1",
          400: "#C1543A",
          500: "#B4432D",
          600: "#963823",
        },
        gold: {
          400: "#D8B84A",
          500: "#C9A227",
          600: "#A9861D",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      backgroundImage: {
        "ledger-lines":
          "repeating-linear-gradient(180deg, transparent, transparent 35px, #E4DCC8 36px)",
      },
    },
  },
  plugins: [],
};
