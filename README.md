# 童学导航（kids-edu-nav）

面向中国家长的**免费与开源儿童教育资源导航站**，基于 **Astro 5 + Tailwind CSS v4 + TypeScript + Pagefind** 构建。

核心设计理念：**以多维筛选承接家长痛点，以静态化 SEO 详情页吃透搜索长尾，以内置免登录小工具拉高留存与分享传播。**

## ✨ 已内置完整功能

1. **多维筛选首页 (`/`)**：支持关键词即时检索、核心学科、适用学段、国内直连、免登录即用、开源项目组合过滤。
2. **3 个免登录、纯浏览器运行的刚需学习小工具 (`/tools/`)**：
   - **小学口算题 A4 生成器** (`/tools/math-worksheet/`)：支持 10/20/100 以内加减、表内乘除与四则混合，附带参考答案页与纯净 A4 打印样式。
   - **语文同步生字田字格字帖生成器** (`/tools/hanzi-copybook/`)：支持田字格/米字格、描红字数与格线颜色自定义，纯净无水印打印。
   - **英语单词语音听写 & 闪卡助手** (`/tools/english-dictation/`)：调用浏览器语音引擎免费报听写，支持自定义课本词表、慢速朗读与翻转核对。
3. **高转化 SEO 详情页 (`/resource/[slug]/`)**：
   - 自动按公式生成 Title / Description / Open Graph / Canonical。
   - 内置 `BreadcrumbList` + `WebApplication` + `FAQPage` 三重 JSON-LD 结构化数据。
   - 包含面包屑、实测可用时间胶囊、家长 10 秒速览参数表、3 步上手指南、FAQ 手风琴及同类替代推荐。
4. **完整的聚合页体系**：
   - 学科分类页 (`/category/[subject]/`)
   - 学段聚合页 (`/age/[stage]/`)
   - 精选专题承接页 (`/collections/[slug]/`) —— 适合小红书/抖音单篇笔记精准承接
   - 家长投稿与死链反馈页 (`/submit/`)
5. **18 篇实测精选资源内容**：开箱即用，涵盖英语启蒙、数学口算、语文识字、少儿编程、科学仿真实验与开源早教套装。
6. **防死链自动化巡检脚本**：内置 `scripts/check-links.mjs`，零第三方依赖定时检查外链 HTTP 状态和延迟。

---

## 🚀 本地开发与构建

环境要求：Node.js 20+（推荐 22 LTS）

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器 (默认 http://localhost:4321)
npm run dev

# 3. 生产构建（自动生成静态 HTML + Sitemap + Pagefind 全文搜索索引）
npm run build

# 4. 本地预览生产产物
npm run preview
```

> 三站部署：正式主站腾讯云 EdgeOne Makers（https://nav.250886.xyz，全球不含大陆区域免备案；2026-12-26 联通手机流量实测速度可，Cloudflare 站基本打不开，canonical 与 sitemap 均指向 nav），备用站 Cloudflare Pages（https://edu.250886.xyz），镜像 GitHub Pages（https://25283531.github.io/edu-nav/）。构建时用环境变量 `SITE_URL` / `BASE_PATH` 区分，站内链接统一走 `src/lib/paths.ts` 的 `withBase()`。

---

## ➕ 如何新增一个教育资源？

只需在 `src/content/resources/` 目录下新建一个 `.md` 文件（如 `my-new-tool.md`），按以下 Frontmatter 填写，Astro 会在构建时自动生成详情页、更新首页筛选、更新对应学科/学段聚合页并加入 Sitemap：

```yaml
---
title: "资源名称"
subtitle: "一句话核心定位"
summary: "卡片与搜索结果展示的简短摘要"
url: "https://example.com/"
github: "" # 开源项目可填 GitHub 地址
selfHostedUrl: "" # 若已在自己服务器部署，可填 /tools/xxx/
ages: ["3-6", "grade-1-3"] # 可选: 3-6 | grade-1-3 | grade-4-6 | middle-school
subjects: ["english"] # 可选: english | math | chinese | coding | science | art | habits
access: "direct" # direct(国内直连) | slow(直连偏慢) | proxy(需加速)
pricing: "free" # free(完全免费) | freemium(核心免费) | opensource(开源免费)
pricingNote: "具体免费范围说明"
loginRequired: false
language: "简体中文"
devices: ["tablet", "desktop"] # mobile | tablet | desktop | offline
openSource: false
license: ""
featured: false
lastVerified: "2026-12-09"
collections: ["free-phonics"]
faqs:
  - q: "常见问题 1？"
    a: "简明解答 1。"
---

## 它能帮孩子解决什么问题？
...
```

---

## 🔍 定期巡检外链状态

```bash
npm run check-links
```

运行后会在项目根目录生成 `link-check-report.md`，列出每个收录站点的 HTTP 状态码与响应毫秒数，可挂到 Cron 或 GitHub Actions 每周自动跑一次。

---

## 🐳 部署方式

### 三站同步（当前线上方式）

同一仓库 `main` 分支推送后三边自动发布，无需自有服务器：

- **Cloudflare Pages（备用站）**：Git 集成监听 `main`，构建命令 `npm run build`，输出 `dist`，自定义域名 `edu.250886.xyz`（`SITE_URL=https://nav.250886.xyz`、`BASE_PATH=/`）。
- **GitHub Pages（镜像）**：`.github/workflows/deploy.yml` 自动构建发布（`SITE_URL=https://25283531.github.io`、`BASE_PATH=/edu-nav`）。
- **EdgeOne Makers（正式主站）**：Git 集成监听 `main`，构建命令 `npm run build`，输出 `dist`，自定义域名 `nav.250886.xyz`（`SITE_URL=https://nav.250886.xyz`、`BASE_PATH=/`）。

canonical 与 OG 始终指向主站 nav.250886.xyz，避免三站重复收录。带后端的自研服务（如 DeepTutor）不在本站托管，资源卡片以 IP+端口直连链接形式挂出。

### 方式 A：Docker 一键部署

```bash
docker build -t kids-edu-nav .
docker run -d --name kids-edu-nav -p 8080:80 --restart unless-stopped kids-edu-nav
```

### 方式 B：Caddy 静态托管（最轻量）

本地执行 `npm run build` 后，将 `dist/` 目录上传至服务器 `/var/www/kids-edu-nav/dist`，参考项目内 `Caddyfile.example` 配置即可自动签发 HTTPS 证书。
