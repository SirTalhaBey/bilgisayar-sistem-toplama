import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'background': '#e6b1a7',
                'surface': '#973003',
                'primary': '#bf6547',
                'primary-hover': '#e6b1a7',
                'accent': '#f59e0b',
                'text-main': '#e5e7eb',
                'text-secondary': '#9ca3af',
            },
        },
    },
    plugins: [],
}
export default config