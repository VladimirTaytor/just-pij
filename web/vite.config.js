import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    sveltekit({
      // Preserve the existing Netlify publish directory.
      adapter: adapter({ pages: '__sapper__/export', fallback: '404.html' }),
      env: { dir: '..' },
    }),
  ],
})
