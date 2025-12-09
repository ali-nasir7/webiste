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
                    DEFAULT: '#0F172A', // Deep Navy / Charcoal
                    light: '#1E293B',
                    dark: '#020617',
                },
                secondary: {
                    DEFAULT: '#C5A572', // Luxury Gold
                    light: '#D4B886',
                    dark: '#A38555',
                },
                background: {
                    DEFAULT: '#FFFFFF',
                    subtle: '#F8F9FA',
                },
                text: {
                    main: '#1F2937',
                    muted: '#6B7280',
                    inverted: '#FFFFFF',
                }
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            container: {
                center: true,
                padding: '2rem',
                screens: {
                    '2xl': '1400px',
                },
            },
        },
    },
    plugins: [],
}
