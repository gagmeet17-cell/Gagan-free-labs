import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  corePlugins: {
    preflight: false, // preserve our existing CSS reset
  },
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config
