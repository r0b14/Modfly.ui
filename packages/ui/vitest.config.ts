import { defineConfig } from 'vitest/config';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  // Mesmo comportamento do tsup: todo `.svg` vira componente React.
  plugins: [svgr({ include: '**/*.svg' })],
  esbuild: { jsx: 'automatic' },
  test: { environment: 'jsdom', globals: true, include: ['src/**/*.test.tsx'] },
});
