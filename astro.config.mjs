import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zhu-haifeng.github.io',
  output: 'static',
  publicDir: './assets',
  vite: {
    plugins: [
      {
        // 开发预览：让 /lab/<name>/ 形式的目录地址解析到 index.html。
        // 仅作用于 astro dev，不影响静态构建（线上由 GitHub Pages 提供目录索引）。
        name: 'dev-serve-public-dir-index',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            if (req.url && /^\/lab\/[^/.]+(\/[^/.]*)?\/$/.test(req.url)) {
              req.url += 'index.html';
            }
            next();
          });
        },
      },
    ],
  },
});
