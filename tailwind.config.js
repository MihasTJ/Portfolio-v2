/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FFFFFF',
        surface: '#F5F7FA',
        surface2: '#EEF1F6',
        ink: '#121212',
        muted: '#6B7280',
        light: '#9CA3AF',
        blue: '#007AFF',
        'blue-light': '#EBF4FF',
      },
      fontFamily: {
        jakarta: ['var(--font-jakarta)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'SF Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        'sm': '12px',
        'md': '18px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'soft': '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'lift': '0 4px 16px rgba(0,0,0,0.07), 0 2px 6px rgba(0,0,0,0.04)',
        'float': '0 12px 40px rgba(0,0,0,0.09), 0 4px 12px rgba(0,0,0,0.05)',
        'blue': '0 4px 14px rgba(0,122,255,0.3)',
      },
    },
  },
  plugins: [],
}
