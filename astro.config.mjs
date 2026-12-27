// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serve o site num caminho de projeto: https://jnv7.github.io/eureka/
export default defineConfig({
  site: 'https://jnv7.github.io',
  base: '/eureka',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'pt-pt',
    locales: ['pt-pt'],
  },
});
