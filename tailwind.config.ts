import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        xbox: {
          green: "#92C83E", // classic 360 blade lime
          deep: "#107C10", // modern Xbox green
        },
        // The only neutral scale: a faintly cool console gray.
        steel: {
          50: "#f8f9f9",
          100: "#eef0f1",
          200: "#dfe3e4",
          300: "#c6cbcd",
          400: "#9aa1a4",
          500: "#70777b",
          600: "#545b5f",
          700: "#3f4548",
          800: "#2a2f32",
          900: "#181c1e",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      // Radius scale: panels 14px, controls and media 8px.
      borderRadius: { panel: "14px", control: "8px" },
      boxShadow: {
        panel: "0 22px 38px -24px rgba(24,28,30,0.6), 0 2px 5px -2px rgba(24,28,30,0.18)",
        lift: "0 30px 46px -24px rgba(24,28,30,0.7), 0 3px 8px -2px rgba(24,28,30,0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
