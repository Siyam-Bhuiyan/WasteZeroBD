import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./admin/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
      colors: {
        // Deep forest neutrals used for text, the sidebar and dark panels
        ink: {
          DEFAULT: "#0F2018",
          50: "#F3F6F4",
          100: "#E5ECE7",
          200: "#CBD7CF",
          300: "#A5B8AB",
          400: "#7A9081",
          500: "#5A6F62",
          600: "#44574B",
          700: "#33443A",
          800: "#203128",
          900: "#14251C",
          950: "#0A1610",
        },
        // A leafy green-lime, calmer than Tailwind's yellow lime
        lime: {
          50: "#F2FBEE",
          100: "#E1F5D8",
          200: "#C6EBB6",
          300: "#98DB7C",
          400: "#74C858",
          500: "#55AD3B",
          600: "#418A2D",
          700: "#356D27",
          800: "#2D5723",
          900: "#27491F",
          950: "#10280C",
        },
        // Muted grey-green used for the app sidebar
        sage: {
          50: "#F3F6F0",
          100: "#E6ECDF",
          200: "#D2DDC7",
          300: "#BACBAB",
          400: "#9DB28A",
          500: "#829970",
          600: "#56735C",
          700: "#44614B",
          800: "#37503F",
          900: "#2B3F31",
        },
        cream: "#F3F5EF",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,32,24,0.04), 0 6px 20px -8px rgba(15,32,24,0.10)",
        lift: "0 2px 6px rgba(15,32,24,0.05), 0 22px 44px -18px rgba(15,32,24,0.28)",
        glow: "0 10px 30px -8px rgba(116,200,88,0.55)",
        "inner-line": "inset 0 1px 0 rgba(255,255,255,0.08)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-tilt": {
          "0%, 100%": { transform: "translateY(0) rotate(-2deg)" },
          "50%": { transform: "translateY(-12px) rotate(1deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-y": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(-50%)" },
        },
        drive: {
          from: { transform: "translateX(-30%)" },
          to: { transform: "translateX(110%)" },
        },
        draw: {
          from: { strokeDashoffset: "1" },
          to: { strokeDashoffset: "0" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "none" },
        },
        scan: {
          "0%": { top: "6%", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { top: "92%", opacity: "0" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.08)" },
          "66%": { transform: "translate(-24px, 22px) scale(0.94)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.6)", opacity: "0.7" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        "pop-in": {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "60%": { transform: "scale(1.08)", opacity: "1" },
          "100%": { transform: "scale(1)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(0deg) scale(1)" },
          "50%": { transform: "rotate(2deg) scale(1.025)" },
        },
        progress: {
          "0%": { transform: "scaleX(0)" },
          "40%": { transform: "scaleX(0.55)" },
          "100%": { transform: "scaleX(0.92)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-tilt 8s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-y": "marquee-y 36s linear infinite",
        drive: "drive 10s linear infinite",
        draw: "draw 1.1s cubic-bezier(0.65, 0, 0.35, 1) 0.6s both",
        shimmer: "shimmer 2.2s linear infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        scan: "scan 3.2s ease-in-out infinite",
        blob: "blob 18s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.2, 0.6, 0.4, 1) infinite",
        "pop-in": "pop-in 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "spin-slow": "spin 28s linear infinite",
        sway: "sway 8s ease-in-out infinite",
        progress: "progress 8s cubic-bezier(0.1, 0.6, 0.2, 1) forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
