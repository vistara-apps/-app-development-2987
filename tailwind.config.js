/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(220 89.8% 45.1%)',
          50: 'hsl(220 89.8% 97%)',
          100: 'hsl(220 89.8% 94%)',
          200: 'hsl(220 89.8% 87%)',
          300: 'hsl(220 89.8% 77%)',
          400: 'hsl(220 89.8% 65%)',
          500: 'hsl(220 89.8% 45.1%)',
          600: 'hsl(220 89.8% 38%)',
          700: 'hsl(220 89.8% 32%)',
          800: 'hsl(220 89.8% 26%)',
          900: 'hsl(220 89.8% 20%)'
        },
        accent: {
          DEFAULT: 'hsl(319 91.7% 51%)',
          50: 'hsl(319 91.7% 97%)',
          100: 'hsl(319 91.7% 94%)',
          200: 'hsl(319 91.7% 87%)',
          300: 'hsl(319 91.7% 77%)',
          400: 'hsl(319 91.7% 65%)',
          500: 'hsl(319 91.7% 51%)',
          600: 'hsl(319 91.7% 42%)',
          700: 'hsl(319 91.7% 35%)',
          800: 'hsl(319 91.7% 28%)',
          900: 'hsl(319 91.7% 22%)'
        },
        surface: 'hsl(220 13% 99%)',
        background: 'hsl(220 13% 94%)',
        foreground: 'hsl(220 13% 18%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px'
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 13%, 18%, 0.10)'
      }
    },
  },
  plugins: [],
}