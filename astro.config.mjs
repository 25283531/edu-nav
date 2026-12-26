import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 双站部署：同一份源码发到两个静态托管，靠环境变量区分。
// - Cloudflare Pages（主站）：SITE_URL=https://edu.250886.xyz，BASE_PATH=/
// - GitHub Pages（镜像）：SITE_URL=https://25283531.github.io，BASE_PATH=/edu-nav
const site = process.env.SITE_URL || 'https://edu.250886.xyz';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    format: 'directory',
  },
});
