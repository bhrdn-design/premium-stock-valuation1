import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B0F19",
          light: "#111827",
          glass: "rgba(17, 24, 39, 0.55)",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F3D97A",
          dark: "#9C7A1E",
        },
        emerald: {
          DEFAULT: "#10B981",
          glow: "rgba(16, 185, 129, 0.35)",
        },
        ruby: {
          DEFAULT: "#EF4444",
          glow: "rgba(239, 68, 68, 0.35)",
        },
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 0 25px -5px rgba(212, 175, 55, 0.25)",
        "glow-green": "0 0 25px -5px rgba(16, 185, 129, 0.35)",
        "glow-red": "0 0 25px -5px rgba(239, 68, 68, 0.35)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
        shimmer: "shimmer 2s infinite linear",
        blink: "blink 1s ease-in-out 2",
      },
    },
  },
  plugins: [],
};
export default config;
