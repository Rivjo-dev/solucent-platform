import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F8F6F1",      // Primary background
        surface: "#FFFFFF",    // Secondary background
        ink: "#111111",        // Primary text
        muted: "#4B4B4B",      // Secondary text
        line: "#E8E4DA",       // Border
        gold: {
          DEFAULT: "#C9A86A",  // Gold primary
          premium: "#B58A3C",  // Gold premium
          hover: "#D6B57A",    // Gold hover
        },
        dark: {
          DEFAULT: "#0F0F0F",  // Dark section
          card: "#171717",     // Dark card
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 40px -12px rgba(15,15,15,0.18)",
        gold: "0 18px 50px -20px rgba(181,138,60,0.55)",
        lift: "0 30px 60px -28px rgba(15,15,15,0.30)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg,#D6B57A 0%,#C9A86A 45%,#B58A3C 100%)",
        "dark-radial": "radial-gradient(1200px 600px at 70% -10%, rgba(201,168,106,0.18), transparent 60%)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "none" } },
        "fade-down": { "0%": { opacity: "0", transform: "translateY(-10px)" }, "100%": { opacity: "1", transform: "none" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      animation: {
        "fade-up": "fade-up .6s cubic-bezier(.16,1,.3,1) both",
        "fade-down": "fade-down .4s ease both",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
