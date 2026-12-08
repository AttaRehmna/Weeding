/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#F4EFE7",
          light: "#FAF7F2",
          warm: "#EDE5D8",
        },
        charcoal: {
          DEFAULT: "#292421",
          soft: "#3D3631",
          muted: "#6B625B",
        },
        champagne: {
          DEFAULT: "#B59A76",
          light: "#D1BEA0",
          dark: "#967B56",
        },
        rose: {
          dusty: "#9B746C",
          soft: "#B9958E",
        },
        olive: {
          DEFAULT: "#777B65",
          soft: "#959983",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.22em",
        luxury: "0.14em",
      },
      backgroundImage: {
        "grain-subtle":
          "radial-gradient(rgba(41, 36, 33, 0.03) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
