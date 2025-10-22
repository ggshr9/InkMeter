# 📋 InkMeter GitHub Pages 部署检查清单

## ✅ 文件准备

- [x] `docs/index.html` - 主页 (38KB, 完整)
- [x] `docs/images/` - 图片目录 (含 README)
- [x] `docs/QUICKSTART.md` - 快速启动指南
- [x] `docs/GITHUB_PAGES_DEPLOYMENT.md` - 详细部署文档
- [x] `docs/SITE_README.md` - 站点架构说明
- [x] `docs/images/preview-full-page.png` - 页面预览截图
- [x] `GITHUB_PAGES_SUMMARY.md` - 项目总结

## 🎯 部署前检查

### 本地测试
- [ ] 本地预览正常 (`python3 -m http.server 8080`)
- [ ] 所有区块正常显示
- [ ] 链接和锚点可点击
- [ ] 移动端响应式正常
- [ ] 中文字体显示正常

### 内容审查
- [ ] 邮箱地址已确认 (当前: hello@inkmeter.ai)
- [ ] GitHub 链接已确认 (当前: https://github.com/InkMeter)
- [ ] 所有文案符合预期
- [ ] 价格方案已确认 (当前为占位)

## 🚀 部署步骤

### 1. 提交代码
```bash
git add docs/ GITHUB_PAGES_SUMMARY.md DEPLOYMENT_CHECKLIST.md
git commit -m "Add InkMeter marketing site for GitHub Pages"
git push origin main
```

### 2. GitHub 设置
- [ ] Settings → Pages
- [ ] Source: Deploy from a branch
- [ ] Branch: `main`
- [ ] Folder: `/docs`
- [ ] 点击 Save

### 3. 等待部署
- [ ] 等待 1-2 分钟
- [ ] 访问站点 URL
- [ ] 验证所有功能正常

## 📊 部署后验证

### 基础检查
- [ ] 页面可访问 (无 404)
- [ ] 样式正常加载 (Tailwind CDN)
- [ ] 导航链接工作
- [ ] 锚点跳转正常
- [ ] CTA 按钮可点击

### 跨浏览器测试
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (如可用)
- [ ] 移动浏览器

### 性能检查
- [ ] 页面加载速度 < 3s
- [ ] Lighthouse 分数 > 90
- [ ] 无控制台错误

## 🎨 后续优化 (可选)

### 短期 (内测前)
- [ ] 生成真实功能截图
  - [ ] dashboard-overview.png
  - [ ] evidence-anchor.png
  - [ ] chat-interface.png
  - [ ] report-preview.png
- [ ] 设计 InkMeter Logo
- [ ] 更新邮箱为实际联系方式
- [ ] 添加 Google Analytics (如需要)

### 中期 (内测中)
- [ ] 配置自定义域名 (如 inkmeter.ai)
- [ ] 创建 CNAME 文件
- [ ] 添加 SSL 证书 (GitHub Pages 自动)
- [ ] 收集用户反馈更新 FAQ

### 长期 (公测后)
- [ ] 添加客户案例/推荐
- [ ] 博客内容集成
- [ ] 多语言支持 (英文版)
- [ ] 视频演示
- [ ] A/B 测试与优化

## 📚 相关文档

- **快速开始**: `docs/QUICKSTART.md`
- **部署详解**: `docs/GITHUB_PAGES_DEPLOYMENT.md`
- **站点说明**: `docs/SITE_README.md`
- **项目总结**: `GITHUB_PAGES_SUMMARY.md`
- **图片指南**: `docs/images/README.md`

## 🆘 问题排查

如遇问题,按以下顺序检查:

1. **GitHub Actions 日志** (如使用 Actions 部署)
2. **浏览器开发者工具控制台**
3. **GitHub Pages 设置页面**
4. **参考 `GITHUB_PAGES_DEPLOYMENT.md` 常见问题部分**

---

**✅ 所有检查完成后,即可正式发布!**

站点地址将为: `https://<username>.github.io/<repository-name>/`

（实际地址取决于你的 GitHub 用户名和仓库名）
