/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",        // fundo branco clean
        foreground: "#1a1a1a",        // texto principal carvão
        primary: "#ffbd09",           // amarelo retrô da Mingru
        "primary-foreground": "#1a1a1a",
        secondary: "#f5f5f5",         // cinza claro
        "secondary-foreground": "#1a1a1a",
        accent: "#333333",            // carvão
        "accent-foreground": "#ffffff",
        muted: "#e5e5e5",             // cinza suave
        "muted-foreground": "#666666",
      },
    },
  },
  plugins: [],
}
