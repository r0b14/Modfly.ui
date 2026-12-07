/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', '!./src/**/*.stories.tsx', '!./src/**/*.test.tsx'],
  // O reset (preflight) é responsabilidade da aplicação, que já usa Tailwind.
  corePlugins: { preflight: false },
  theme: require('./tailwind.theme.cjs'),
};
