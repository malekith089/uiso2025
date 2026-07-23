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
        // UISO 2026 Color Palette
        "purple-dark": "#3A0674",
        "purple": "#7C1997",
        "pink": "#FD96FF",
        "blue-light": "#81B2FE",
        "blue-dark": "#5A6AE3",
        "teal": "#49AAB0",
        "beige": "#AD9F82",
        "yellow": "#FFD04E",
        "orange": "#FF8508",
        "red": "#E21A25",
        primary: {
          DEFAULT: "#FF8508", // Orange as primary CTA
          foreground: "#FFFFFF",
          light: "#FFA03F",
          dark: "#E07107",
        },
        secondary: {
          DEFAULT: "#7C1997", // Purple
          foreground: "#FFFFFF",
          light: "#9C3DB3",
          dark: "#5C0877",
        },
        accent: {
          DEFAULT: "#49AAB0", // Teal
          foreground: "#FFFFFF",
          light: "#5CBFC5",
          dark: "#3A8A8F",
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

