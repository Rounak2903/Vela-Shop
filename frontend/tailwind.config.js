/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0D",
        panel: "#161513",
        elevated: "#1E1C19",
        hairline: "#2B2824",
        ivory: "#F5F1E8",
        muted: "#9B9690",
        gold: {
          DEFAULT: "#C9A227",
          light: "#E0BB4A",
          dim: "#8C7220",
        },
        wine: "#6B1F2A",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
};
