/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Fraunces'", "Georgia", "serif"],
        sans: ["'Inter Tight'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        ink: {
          50: "#f7f6f2",
          100: "#ebe8df",
          200: "#d8d2c2",
          300: "#b8ae96",
          400: "#8a8068",
          500: "#5a5240",
          600: "#3d3729",
          700: "#2a261c",
          800: "#1a1812",
          900: "#0d0c08",
        },
        accent: {
          DEFAULT: "#c9622e",
          light: "#e8834d",
          dark: "#a04a1f",
        },
        sage: "#6b7d5c",
        navy: "#2c3e50",
      },
    },
  },
  plugins: [],
};
