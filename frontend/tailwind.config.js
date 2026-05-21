/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#03050e',
          900: '#070b18',
          800: '#0d1224',
          700: '#111828',
          600: '#162035',
          500: '#1e2d4a',
        },
        gold: {
          DEFAULT: '#f0c040',
          light: '#f5d570',
          dark: '#c89020',
        },
        neon: {
          DEFAULT: '#38bdf8',
          light: '#7dd3fc',
          dark: '#0ea5e9',
        },
        glass: {
          DEFAULT: 'rgba(255,255,255,0.04)',
          border: 'rgba(255,255,255,0.08)',
          hover: 'rgba(255,255,255,0.07)',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 24px rgba(240,192,64,0.45)',
        'gold-lg': '0 0 48px rgba(240,192,64,0.35)',
        neon: '0 0 24px rgba(56,189,248,0.45)',
        'neon-lg': '0 0 48px rgba(56,189,248,0.35)',
        glass: '0 8px 32px rgba(0,0,0,0.55)',
        card: '0 4px 24px rgba(0,0,0,0.45)',
        'inner-gold': 'inset 0 1px 0 rgba(240,192,64,0.15)',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #03050e 0%, #070b18 55%, #0a0f1e 100%)',
        'gradient-gold': 'linear-gradient(135deg, #f0c040 0%, #c89020 100%)',
        'gradient-neon': 'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        'gradient-gold-card': 'linear-gradient(135deg, rgba(240,192,64,0.12) 0%, rgba(240,192,64,0.03) 100%)',
        'gradient-neon-card': 'linear-gradient(135deg, rgba(56,189,248,0.12) 0%, rgba(56,189,248,0.03) 100%)',
        'gradient-green-card': 'linear-gradient(135deg, rgba(52,211,153,0.12) 0%, rgba(52,211,153,0.03) 100%)',
        'gradient-red-card': 'linear-gradient(135deg, rgba(248,113,113,0.12) 0%, rgba(248,113,113,0.03) 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
