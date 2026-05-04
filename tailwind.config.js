import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',

    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                display: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                brand: {
                    50:  '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                    950: '#172554',
                },
                cyan: {
                    accent: '#00D4FF',
                },
                navy: {
                    950: '#050B18',
                    900: '#0A0F1E',
                    800: '#0D1729',
                    700: '#111E35',
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-mesh': 'radial-gradient(at 40% 20%, rgba(37,99,235,0.25) 0, transparent 50%), radial-gradient(at 80% 0%, rgba(0,212,255,0.1) 0, transparent 40%), radial-gradient(at 0% 50%, rgba(99,102,241,0.1) 0, transparent 50%)',
            },
            keyframes: {
                'gradient-shift': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%':       { backgroundPosition: '100% 50%' },
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%':      { transform: 'translateY(-12px)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                    '50%':      { opacity: '0.8', transform: 'scale(1.05)' },
                },
                'shimmer': {
                    '0%':   { backgroundPosition: '-200% center' },
                    '100%': { backgroundPosition:  '200% center' },
                },
            },
            animation: {
                'gradient-shift': 'gradient-shift 6s ease infinite',
                'float':          'float 4s ease-in-out infinite',
                'pulse-glow':     'pulse-glow 3s ease-in-out infinite',
                'shimmer':        'shimmer 3s linear infinite',
            },
        },
    },

    plugins: [forms],
};
