import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1280px" } },
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ["Archivo", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        // Identidade NordSol
        navy: {
          50: "#eef2f8",
          100: "#d9e1ee",
          200: "#b3c2da",
          300: "#8197bb",
          400: "#57709a",
          500: "#3b5680",
          600: "#2b4a72", // azul da logo
          700: "#203a5e",
          800: "#172b48",
          900: "#0f1f36",
        },
        sun: {
          50: "#fff6ed",
          100: "#ffe9d4",
          200: "#fdd0a6",
          400: "#fb9645",
          500: "#f77b10", // laranja da logo
          600: "#e0670a",
          700: "#b9520c",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,31,54,0.04), 0 8px 24px -12px rgba(15,31,54,0.12)",
        lift: "0 1px 2px rgba(15,31,54,0.05), 0 18px 40px -20px rgba(15,31,54,0.22)",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
