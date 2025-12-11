import type {Config} from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const rotateY = plugin(function ({ addUtilities }) {
  addUtilities({
    '.rotate-y-15': {
      transform: 'rotateY(15deg)',
    },
    '.rotate-y-0': {
        transform: 'rotateY(0deg)',
    }
  })
})


export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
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
        body: ['var(--font-space-grotesk)', 'sans-serif'],
        headline: ['var(--font-space-grotesk)', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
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
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        'neon-cyan': '0 0 5px theme(colors.accent.DEFAULT), 0 0 10px theme(colors.accent.DEFAULT), 0 0 15px theme(colors.accent.DEFAULT)',
        'neon-cyan-sm': '0 0 3px theme(colors.accent.DEFAULT), 0 0 6px theme(colors.accent.DEFAULT)',
        'neon-primary': '0 0 5px theme(colors.primary.DEFAULT), 0 0 10px theme(colors.primary.DEFAULT), 0 0 15px theme(colors.primary.DEFAULT)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'confetti-fall': {
            '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: '1' },
            '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        'fly': {
            '0%': { transform: 'translateX(-100%) translateY(20%)' },
            '100%': { transform: 'translateX(calc(100vw + 100%)) translateY(-20%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'confetti-fall': 'confetti-fall linear forwards',
        'fly': 'fly 3s ease-in-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate'), rotateY],
} satisfies Config;
