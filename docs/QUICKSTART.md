# 🚀 InkMeter GitHub Pages 快速启动

## 立即部署 (3 分钟)

### 步骤 1: 提交代码到 GitHub

```bash
# 在项目根目录执行
git add docs/
git commit -m "Add InkMeter marketing site for GitHub Pages"
git push origin main
```

### 步骤 2: 启用 GitHub Pages

1. 访问你的 GitHub 仓库页面
2. 点击 **Settings** (设置)
3. 在左侧菜单找到 **Pages**
4. 在 **Source** 下:
   - Branch: 选择 `main`
   - Folder: 选择 `/docs`
5. 点击 **Save** (保存)

### 步骤 3: 等待部署完成

- 部署通常需要 **1-2 分钟**
- 页面会显示站点地址: `https://<username>.github.io/<repo-name>/`
- 点击链接访问你的站点!

## 🎨 本地预览 (推荐先测试)

### 使用 Python (最简单)

```bash
cd docs
python3 -m http.server 8080
```

然后在浏览器打开: http://localhost:8080

### 使用 Node.js

```bash
npx http-server docs -p 8080
```

### 使用 VS Code Live Server

1. 安装 **Live Server** 扩展
2. 右键点击 `docs/index.html`
3. 选择 **Open with Live Server**

## ✅ 检查清单

在部署前,确认:

- [ ] `docs/index.html` 文件存在且完整
- [ ] 本地预览正常 (样式加载,链接可点击)
- [ ] 所有内容为中文且符合预期
- [ ] 邮箱地址 `hello@inkmeter.ai` 已替换为实际地址 (如需要)

## 🖼️ 后续优化 (可选)

### 添加真实截图

当 Web 应用准备好后:

```bash
# 1. 启动开发服务器
pnpm dev

# 2. 访问 http://localhost:5173 并截图

# 3. 将图片放到 docs/images/ 目录

# 4. 在 index.html 中替换占位符
# 搜索: <span class="text-4xl">📊</span>
# 替换为: <img src="images/dashboard.png" alt="仪表盘" class="w-full rounded-xl mb-6">
```

### 自定义域名 (可选)

1. **购买域名** (如 `inkmeter.ai`)

2. **配置 DNS**
   ```
   类型: CNAME
   主机: www
   值: <username>.github.io
   ```

3. **在 GitHub Pages 设置中添加域名**
   - Settings → Pages → Custom domain
   - 输入 `www.inkmeter.ai`
   - 勾选 **Enforce HTTPS**

4. **创建 CNAME 文件**
   ```bash
   echo "www.inkmeter.ai" > docs/CNAME
   git add docs/CNAME
   git commit -m "Add custom domain"
   git push
   ```

## 📊 站点预览

完整页面截图已保存在 `docs/images/preview-full-page.png`,可直接查看效果!

## 🆘 遇到问题?

### 页面 404

- 等待 3-5 分钟 (部署需要时间)
- 确认 Settings → Pages 中配置正确
- 检查分支是否为 `main`,文件夹是否为 `/docs`

### 样式丢失

- 检查浏览器控制台是否有 CORS 错误
- 确认 Tailwind CSS CDN 可访问
- 清除浏览器缓存后重试

### 链接不工作

- 确认使用的是相对路径 (已配置)
- 检查锚点 ID 是否正确 (#features, #pricing, #faq)

## 📚 更多文档

- **详细部署指南**: `GITHUB_PAGES_DEPLOYMENT.md`
- **站点架构说明**: `SITE_README.md`
- **项目总结**: `GITHUB_PAGES_SUMMARY.md`
- **图片资源指南**: `images/README.md`

---

**🎉 部署成功后,欢迎分享站点链接!**
