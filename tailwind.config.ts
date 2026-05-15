import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF6E9",
        ink: "#0F0F12",
        moodie: {
          calma: "#7C6BFF",
          energia: "#FF7A3D",
          enfoque: "#2A6DF4",
          nootropicos: "#7C3AED",
          sueno: "#1B1B6F",
          inmune: "#FFB23B",
          gut: "#FF7AB8",
          belleza: "#FF4DA1",
          longevidad: "#1F8A8A",
          mood: "#FFB36B"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        spinSlow: "spin 24s linear infinite",
        marquee: "marquee 30s linear infinite",
        wiggle: "wiggle 4s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(2deg)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
