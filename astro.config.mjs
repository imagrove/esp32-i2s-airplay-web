// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages 项目页：https://imagrove.github.io/esp32-i2s-airplay-web/
// 若日后绑定自定义域名（如 airplay.imagrove.com），把 site 换成域名、base 删掉，
// 并同步 public/robots.txt 与 README 里的地址。
export default defineConfig({
  site: 'https://imagrove.github.io',
  base: '/esp32-i2s-airplay-web',
  trailingSlash: 'ignore',
});
