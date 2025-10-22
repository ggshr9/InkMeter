# InkMeter GitHub Pages 部署指南

## 📋 概述

本文档介绍如何将 InkMeter 宣传站点部署到 GitHub Pages。

## 🚀 快速部署

### 方式一: 通过 GitHub 仓库设置

1. **推送代码到 GitHub**

   ```bash
   git add docs/
   git commit -m "Add GitHub Pages site"
   git push origin main
   ```

2. **启用 GitHub Pages**

   - 进入 GitHub 仓库页面
   - 点击 `Settings` → `Pages`
   - 在 `Source` 下拉菜单中选择 `Deploy from a branch`
   - 在 `Branch` 下拉菜单中选择 `main` 分支
   - 在文件夹下拉菜单中选择 `/docs`
   - 点击 `Save`

3. **等待部署完成**

   GitHub 会自动构建并部署站点,通常需要 1-2 分钟。部署完成后,站点地址为:

   ```
   https://<username>.github.io/<repository-name>/
   ```

### 方式二: 通过 GitHub Actions (推荐)

如果需要更多控制或自动化,可以使用 GitHub Actions:

1. **创建 workflow 文件**

   在项目根目录创建 `.github/workflows/deploy-pages.yml`:

   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [ main ]
     workflow_dispatch:

   permissions:
     contents: read
     pages: write
     id-token: write

   jobs:
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - name: Checkout
           uses: actions/checkout@v4

         - name: Setup Pages
           uses: actions/configure-pages@v4

         - name: Upload artifact
           uses: actions/upload-pages-artifact@v3
           with:
             path: './docs'

         - name: Deploy to GitHub Pages
           id: deployment
           uses: actions/deploy-pages@v4
   ```

2. **配置 Pages 设置**

   - `Settings` → `Pages`
   - `Source` 选择 `GitHub Actions`

3. **推送代码触发部署**

   ```bash
   git add .github/workflows/deploy-pages.yml
   git commit -m "Add GitHub Actions deployment"
   git push origin main
   ```

## 🎨 自定义域名 (可选)

### 设置自定义域名

1. **在 DNS 提供商添加记录**

   添加以下 DNS 记录之一:

   - **使用 Apex 域名** (example.com):
     ```
     A     @     185.199.108.153
     A     @     185.199.109.153
     A     @     185.199.110.153
     A     @     185.199.111.153
     ```

   - **使用子域名** (www.example.com):
     ```
     CNAME www <username>.github.io
     ```

2. **在 GitHub Pages 设置中添加域名**

   - `Settings` → `Pages` → `Custom domain`
   - 输入域名 (如 `inkmeter.ai`)
   - 勾选 `Enforce HTTPS`

3. **创建 CNAME 文件**

   在 `docs/` 目录下创建 `CNAME` 文件:

   ```bash
   echo "inkmeter.ai" > docs/CNAME
   git add docs/CNAME
   git commit -m "Add custom domain"
   git push
   ```

## 📝 本地预览

在部署前,可以本地预览站点:

### 使用 Python

```bash
cd docs
python3 -m http.server 8000
# 访问 http://localhost:8000
```

### 使用 Node.js (http-server)

```bash
npx http-server docs -p 8000
# 访问 http://localhost:8000
```

### 使用 VS Code Live Server

1. 安装 `Live Server` 扩展
2. 右键点击 `docs/index.html`
3. 选择 `Open with Live Server`

## 🖼️ 添加截图和图片

1. **从 Web 应用生成截图**

   ```bash
   # 启动开发服务器
   pnpm dev

   # 访问 http://localhost:5173
   # 使用浏览器开发者工具或截图工具捕获界面
   ```

2. **优化图片**

   使用在线工具压缩图片:
   - https://tinypng.com/
   - https://squoosh.app/

3. **放置图片**

   将图片放到 `docs/images/` 目录,并在 HTML 中引用:

   ```html
   <img src="images/dashboard-overview.png" alt="仪表盘概览" class="w-full rounded-xl">
   ```

## 🔧 常见问题

### 404 错误

**问题**: 访问 GitHub Pages 地址出现 404

**解决方案**:
- 确认 `docs/index.html` 文件存在
- 检查 GitHub Pages 设置中的分支和文件夹配置
- 等待 3-5 分钟让部署完成

### 样式未加载

**问题**: 页面显示但样式丢失

**解决方案**:
- 确认使用的是 Tailwind CSS CDN (已在 HTML 中引入)
- 检查浏览器控制台是否有 CORS 错误
- 清除浏览器缓存后重新访问

### 子路径问题

**问题**: 在 `<username>.github.io/<repo-name>/` 下资源链接错误

**解决方案**:
- 使用相对路径 (当前 HTML 已采用)
- 或在所有路径前添加仓库名前缀

## 📊 监控与分析

### 添加 Google Analytics (可选)

在 `</head>` 前添加:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 监控部署状态

- GitHub Actions 页面: `https://github.com/<username>/<repo>/actions`
- Pages 部署历史: `Settings` → `Pages` → `Your site is live at...`

## 🎯 SEO 优化建议

1. **添加 robots.txt**

   在 `docs/` 目录创建 `robots.txt`:

   ```
   User-agent: *
   Allow: /
   Sitemap: https://inkmeter.ai/sitemap.xml
   ```

2. **添加 sitemap.xml**

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://inkmeter.ai/</loc>
       <lastmod>2025-10-22</lastmod>
       <changefreq>weekly</changefreq>
       <priority>1.0</priority>
     </url>
   </urlset>
   ```

3. **Open Graph 标签** (已在 HTML 中可添加)

   在 `<head>` 中添加:

   ```html
   <meta property="og:title" content="InkMeter - 剧本/长文智能评估">
   <meta property="og:description" content="Rubric-as-Code + RAG + 多代理，面向中文创作与审读">
   <meta property="og:image" content="https://inkmeter.ai/images/og-image.png">
   <meta property="og:url" content="https://inkmeter.ai/">
   ```

## 📚 参考资源

- [GitHub Pages 官方文档](https://docs.github.com/en/pages)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [GitHub Actions 文档](https://docs.github.com/en/actions)

## 🆘 获取帮助

如遇问题,请:

1. 检查 GitHub Actions 日志
2. 查看浏览器开发者控制台
3. 参考本文档常见问题部分
4. 在仓库 Issues 中提问

---

**部署成功后,记得更新项目主 README.md,添加站点链接!**
