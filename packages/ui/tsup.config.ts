import { defineConfig } from 'tsup';
import svgr from 'esbuild-plugin-svgr';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  external: ['react', 'react-dom'],
  minify: true,
  // Os componentes usam estado e eventos; necessário no App Router do Next.js.
  banner: { js: '"use client";' },
  // Imagens embutidas: caminhos relativos ao dist não resolvem na aplicação que instala o pacote.
  loader: { '.png': 'dataurl', '.jpg': 'dataurl', '.jpeg': 'dataurl', '.webp': 'dataurl' },
  esbuildPlugins: [svgr()],
});
