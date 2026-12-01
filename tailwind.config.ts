import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#E0141B", dark: "#B00E14", light: "#FF3B41" },
        ink: { DEFAULT: "#0B0B0D", soft: "#17171B", mute: "#2A2A31" },
        paper: { DEFAULT: "#F7F3EC", dark: "#EDE7DC" },
        sun: "#FFC21A",
        sky: "#1F6FEB",
        leaf: "#2FA84F",
        coral: "#FF6B4A",
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Impact", "sans-serif"],
        sans: ['"DM Sans Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 24px 60px -20px rgba(11,11,13,0.35)",
      },
      keyframes: {
        bob: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        scrollcue: { "0%": { transform: "translateY(0)", opacity: "1" }, "100%": { transform: "translateY(14px)", opacity: "0" } },
      },
      animation: {
        bob: "bob 5s ease-in-out infinite",
        scrollcue: "scrollcue 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
