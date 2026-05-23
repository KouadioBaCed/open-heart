import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        brand: {
          pink: "#F2188D",
          green: "#5ED13F",
          blue: "#2567D8",
          yellow: "#D8E214",
        },
        ink: "#1F2937",
        slatey: "#4B5563",
        cloud: "#F5F7F8",
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      spacing: {
        "4.5": "1.125rem",
        "13": "3.25rem",
      },
      boxShadow: {
        soft: "0 14px 44px -20px rgba(31,41,55,0.28)",
        card: "0 24px 60px -28px rgba(31,41,55,0.30)",
        glow: "0 24px 64px -18px rgba(242,24,141,0.40)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(120deg, #F2188D 0%, #2567D8 50%, #5ED13F 100%)",
        "hero-overlay":
          "linear-gradient(180deg, rgba(31,41,55,0.20) 0%, rgba(31,41,55,0.55) 55%, rgba(31,41,55,0.86) 100%)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 7s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
