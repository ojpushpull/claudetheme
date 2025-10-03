/**
 * TAILWIND CONFIGURATION
 *
 * This file controls the styling system for your entire site.
 *
 * HOW TO CUSTOMIZE COLORS:
 * Edit the colors in the 'extend' section below. These custom colors can be used
 * throughout your components with classes like 'bg-primary', 'text-secondary', etc.
 *
 * HOW TO CUSTOMIZE FONTS:
 * - Add Google Fonts or custom fonts in app/layout.tsx
 * - Update the fontFamily section below to use your fonts
 *
 * RESPONSIVE BREAKPOINTS:
 * Default Tailwind breakpoints:
 * - sm: 640px
 * - md: 768px
 * - lg: 1024px
 * - xl: 1280px
 * - 2xl: 1536px
 */

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /**
       * CUSTOM COLORS
       * Define your brand colors here. Use these throughout your site for consistency.
       * Example usage: className="bg-primary text-white"
       */
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',  // Main primary color
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',  // Main secondary color
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        accent: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',  // Main accent color
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
      },

      /**
       * CUSTOM FONTS
       * Add custom font families here after importing them in layout.tsx
       */
      fontFamily: {
        // Example: sans: ['Inter', 'sans-serif'],
        // Example: heading: ['Poppins', 'sans-serif'],
      },

      /**
       * CUSTOM SPACING
       * Add custom spacing values if needed
       */
      spacing: {
        // Example: '128': '32rem',
        // Example: '144': '36rem',
      },

      /**
       * CUSTOM BORDER RADIUS
       * Adjust corner roundness for buttons, cards, etc.
       */
      borderRadius: {
        // Example: 'xl': '1rem',
        // Example: '2xl': '1.5rem',
      },

      /**
       * BOX SHADOWS
       * Add custom shadow styles for depth
       */
      boxShadow: {
        // Example: 'custom': '0 10px 40px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};

export default config;
