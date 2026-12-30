/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: { colors: { brand: { navy: '#080F1D', blue: '#38BDF8', slate: '#142033', white: '#F8FAFC', grey: '#94A3B8', border: '#334155', light: '#0284C7' } }, fontFamily: { sans: ['Inter','system-ui','sans-serif'], mono: ['IBM Plex Mono','ui-monospace','monospace'] } },
  },
  plugins: [],
}
