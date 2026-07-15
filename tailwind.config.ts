import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', lg: '2rem' },
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        // Marque
        gold: {
          DEFAULT: '#C8A64A',
          50: '#FBF7EC',
          100: '#F4EBCF',
          200: '#E7D69F',
          300: '#DAC170',
          400: '#C8A64A',
          500: '#B08F3B',
          600: '#8F722D',
          700: '#6D5622',
          800: '#4B3B17',
          900: '#2A210D',
        },
        ink: {
          DEFAULT: '#0B0B0C',
          800: '#141416',
          700: '#1D1D20',
          600: '#2A2A2E',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        '8xl': ['6rem', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 4px)',
        sm: 'calc(var(--radius) - 8px)',
        xl: 'calc(var(--radius) + 6px)',
        '2xl': 'calc(var(--radius) + 14px)',
      },
      boxShadow: {
        luxe: '0 24px 60px -28px rgba(11,11,12,0.35)',
        'luxe-lg': '0 40px 90px -35px rgba(11,11,12,0.45)',
        gold: '0 18px 45px -22px rgba(200,166,74,0.55)',
      },
      backgroundImage: {
        'gold-line':
          'linear-gradient(90deg, rgba(200,166,74,0) 0%, #C8A64A 20%, #E7D69F 50%, #C8A64A 80%, rgba(200,166,74,0) 100%)',
        'ink-fade':
          'linear-gradient(180deg, rgba(11,11,12,0) 0%, rgba(11,11,12,0.35) 45%, rgba(11,11,12,0.92) 100%)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.25s ease-out',
        'accordion-up': 'accordion-up 0.25s ease-out',
        'slow-zoom': 'slow-zoom 22s ease-out forwards',
        shimmer: 'shimmer 1.8s infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
