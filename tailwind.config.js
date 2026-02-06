/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cream': '#F5F3EE',
                'light-cream': '#FAF8F3',
                'warm-wood': '#D4A574',
                'coffee-brown': '#6B4423',
                'deep-green': '#2F5849',
                'sage-green': '#6B9B8E',
                'dark-green': '#1F3A2E',
                'latte': '#C9A87C',
                'soft-beige': '#E8E2D5',
            },
            fontFamily: {
                'heading': ['Playfair Display', 'serif'],
                'body': ['Inter', 'sans-serif'],
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
            },
            animation: {
                fadeInUp: 'fadeInUp 0.8s ease-out forwards',
                fadeIn: 'fadeIn 0.6s ease-out forwards',
            },
        },
    },
    plugins: [],
    safelist: [
        'animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]',
        'animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]',
        'animate-[fadeInUp_0.8s_ease-out_0.6s_forwards]',
        'animate-[fadeIn_1s_ease-out_1s_forwards]',
        'animate-[fadeIn_0.3s_ease]',
    ],
}
