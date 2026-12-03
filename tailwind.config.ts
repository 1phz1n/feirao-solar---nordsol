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
        display: ["\"Exo 2\"", "Barlow", "sans-serif"],
        sans: ["Barlow", "ui-sans-serif", "system-ui", "sans-serif"],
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
        // Identidade NordSol (mesma paleta do site nordsolabc)
        ink: {
          DEFAULT: "#14294b",
          dark: "#27262c",
          soft: "#5f5e66",
          mute: "#8d8c93",
          line: "#e2e2e2",
          wash: "#f0f0f0",
        },
        sun: {
          DEFAULT: "#e46523",
          dark: "#c9551a",
          soft: "#f2b08c",
          wash: "#fdf1ea",
        },
        whatsapp: "#25a35a",
        navy: "#14294b", // azul-marinho da logo, usado na abertura
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(39,38,44,0.04), 0 12px 32px -18px rgba(39,38,44,0.18)",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
