import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          yellow: "#F5E900",
          acid: "#D7FF00",
          orange: "#FF4D00",
          ink: "#0A0A08",
          steel: "#A8A99E",
          smoke: "#171813",
          bone: "#F2F0DD"
        }
      },
      boxShadow: {
        hazard: "8px 8px 0 #0A0A08",
        "hazard-yellow": "8px 8px 0 #F5E900",
      },
      backgroundImage: {
        "hazard-stripes": "repeating-linear-gradient(135deg,#F5E900 0 18px,#0A0A08 18px 36px)",
        "micro-grid": "linear-gradient(rgba(245,233,0,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(245,233,0,.07) 1px,transparent 1px)",
      },
      animation: {
        marquee: "marquee 24s linear infinite",
        float: "float 5s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(-2deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(245,233,0,0)" },
          "50%": { boxShadow: "0 0 38px rgba(245,233,0,.35)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
