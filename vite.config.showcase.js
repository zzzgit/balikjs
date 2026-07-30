import { defineConfig } from 'vite'
import solidPlugin from 'vite-plugin-solid'

export default defineConfig({
  plugins: [solidPlugin()],
  define: {
    __BALIK_BEM_ENABLED__: JSON.stringify(true),
  },
  server: {
    port: 2828,
    open: true,
  },
})
