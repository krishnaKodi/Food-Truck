/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}", "*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "#F5F5F5",
        foreground: "#333333",
        primary: { DEFAULT: "#FFD54F", foreground: "#000000" },
        secondary: { DEFAULT: "#FFF9C4", foreground: "#000000" },
        // Dark amber keeps accent text readable on both white and pale-yellow surfaces.
        accent: { DEFAULT: "#663800", foreground: "#FFFFFF" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "#FAFAFA", foreground: "#666666" },
      },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
