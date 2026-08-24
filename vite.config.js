import { defineConfig } from 'vite'
import solidPlugin from 'vite-plugin-solid'

export default defineConfig({
  plugins: [solidPlugin()],
  define: {
    __BALIK_BEM_ENABLED__: JSON.stringify(
      process.env.BALIK_BEM === 'true',
    ),
  },
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['solid-js', 'solid-js/web', 'solid-js/store', '@ark-ui/solid', '@ark-ui/solid/factory', 'lucide-solid', '@zag-js/focus-trap'],
      output: {
        // Mirror the src/ module structure in dist/ so consumers'
        // bundlers can drop unused component files wholesale — far more
        // reliable than statement-level tree-shaking of a flat bundle.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        assetFileNames: 'styles.css',
      },
    },
    cssCodeSplit: false,
    minify: 'esbuild',
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.js'],
    transformMode: {
      web: [/\.[jt]sx?$/],
    },
  },
})
