import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
          50:  '#E6FAFF',
          100: '#CCF5FF',
          200: '#99EBFF',
          300: '#4DDDFF',
          400: '#00D4FF',
          500: '#00BADF',
          600: '#0099B5',
          700: '#007A91',
          800: '#005C6E',
          900: '#003D4A',
          950: '#001F26',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
          50:  '#FFF3E8',
          500: '#FF6B00',
          600: '#E05E00',
        },
        cyan: {
          vivid: '#00FFEA',
          bright: '#00D4FF',
          mid:   '#4DD8FF',
          dim:   '#7BA3C8',
        },
        navy: {
          950: '#02040C',
          900: '#040914',
          800: '#080E1F',
          700: '#0D1A35',
          600: '#122045',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to right bottom, rgba(2, 4, 12, 0.97), rgba(4, 9, 20, 0.88))',
        'glass-gradient': 'linear-gradient(135deg, rgba(0, 212, 255, 0.06), rgba(0, 255, 234, 0.02))',
        'glow-gradient': 'radial-gradient(circle at center, rgba(0, 212, 255, 0.18) 0%, transparent 70%)',
        'cyan-glow': 'radial-gradient(ellipse at 50% 0%, rgba(0, 212, 255, 0.2) 0%, transparent 60%)',
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        'cyan': '0 0 40px -4px rgba(0, 212, 255, 0.55)',
        'cyan-sm': '0 0 20px -4px rgba(0, 212, 255, 0.35)',
        'cyan-lg': '0 0 80px -8px rgba(0, 212, 255, 0.4)',
        'orange': '0 0 40px -4px rgba(255, 107, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
export default config;
