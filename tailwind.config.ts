import type { Config } from "tailwindcss"
const { fontFamily } = require("tailwindcss/defaultTheme")

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-poppins)", ...fontFamily.sans],
        logo: ["var(--font-adelia)", "cursive"],
        heading: ["var(--font-soopafresh)", "sans-serif"],
      },
      letterSpacing: {
        heading: "0.1em", // Menambahkan spasi antar karakter untuk judul
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // UISO 2026 Color Palette: Fire (Orange/Red) & Water (Blue) Theme
        primary: {
          DEFAULT: "#FF6B35", // Fire Orange - primary action
          foreground: "#FFFFFF",
          light: "#FF8A5B", // Lighter fire orange
          dark: "#E55A24", // Darker fire orange
        },
        secondary: {
          DEFAULT: "#004E89", // Water Blue - secondary accent
          foreground: "#FFFFFF",
          light: "#1E7CB7", // Lighter water blue
          dark: "#003A66", // Darker water blue
        },
        accent: {
          DEFAULT: "#FFC857", // Golden Yellow - accent
          foreground: "#1a1a1a",
          light: "#FFD87A", // Lighter yellow
          dark: "#E8B63B", // Darker yellow
        },
        fire: {
          DEFAULT: "#FF6B35", // Fire element
          light: "#FF8A5B",
          dark: "#E55A24",
        },
        water: {
          DEFAULT: "#6B9BD1", // Water element
          light: "#A3C4F3",
          dark: "#2E5984",
        },
        neutral: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E7E7E7",
          300: "#D1D1D1",
          400: "#A8A8A8",
          500: "#808080",
          600: "#616161",
          700: "#424242",
          800: "#242424",
          900: "#0A0A0A",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "scroll-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "scroll-left": "scroll-left 30s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config

