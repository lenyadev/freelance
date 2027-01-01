// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: "https://lenyadev.github.io",
  base: "/freelance/",
  vite: {
    build: {
      cssMinify: false,
    }
  }
});
