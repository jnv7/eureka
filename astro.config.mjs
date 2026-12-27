// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serve o site num caminho de projeto: https://www.jnvasconcelos.com/eureka/
export default defineConfig({
  site: 'https://www.jnvasconcelos.com',
  base: '/eureka',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'pt-pt',
    locales: ['pt-pt'],
  },
});
