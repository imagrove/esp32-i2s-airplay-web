# esp32-i2s-airplay-web

ESP32 I2S AirPlay 播放器的项目主页（单页），部署在 GitHub Pages。

- 线上地址：https://imagrove.github.io/esp32-i2s-airplay-web/
- 技术栈：Astro 静态输出，无后端、无运行时依赖
- 视觉：配色取《站点品牌视觉规范》§2 暗色档，页脚取 `_shared/brand/SiteFooter.astro` 副本

## 本地开发

```bash
npm ci
npm run dev      # 本地预览
npm run build    # 产出 dist/
npm run preview  # 预览构建产物
```

## 部署

推 `main` 触发 `.github/workflows/deploy.yml`（官方 Pages Actions：upload-pages-artifact + deploy-pages）。
仓库 Settings → Pages 的 Source 必须是 **GitHub Actions**，不是 "Deploy from a branch"。

## 换成自定义域名时

1. `astro.config.mjs`：`site` 改为新域名，删掉 `base`；
2. 加 `public/CNAME`（一行域名）；
3. 仓库 Settings → Pages → Custom domain 填域名；
4. 若仓库属 private，Pages 需要团队 Pro，否则只能 public。

## 内容状态

页面当前是**结构与口径就位的骨架页**：讲清了 AirPlay（第 1 代 / RAOP）→ 解码 → I2S 出音频的链路、
硬件构成、上手步骤与协议边界（明确 AirPlay 2 需 MFi，不在承诺范围）。

待补的真实信息（写之前先确认，别编）：

- 具体主控型号与板型、使用的解码库/固件工程结构
- 支持的采样率/位深、实测延迟
- 接线图、原理图与外壳（如有）
- 许可证文件（当前页面写的是「见仓库 LICENSE」）
