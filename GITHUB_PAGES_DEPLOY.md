# 📦 GitHub Pages 部署指南

## ✅ 所有页面都已就绪

InkMeter 网站已经完全配置好，可以直接部署到 GitHub Pages！

### 📁 完整页面列表

- ✅ `docs/index.html` - 首页（纯 Prescene 黑白风格）
- ✅ `docs/pricing.html` - 定价页
- ✅ `docs/features.html` - 功能页
- ✅ `docs/faq.html` - FAQ 页
- ✅ `docs/blog.html` - 博客占位页

所有页面都使用**相对路径链接**，可以在任何环境下正常工作。

---

## 🚀 部署步骤

### 方法 1: 新建仓库部署

如果你还没有 GitHub 仓库：

```bash
cd /home/nategu/Desktop/InkMeter

# 1. 初始化 Git 仓库
git init

# 2. 添加所有文件
git add .

# 3. 创建首次提交
git commit -m "feat: 完整 Prescene 风格 InkMeter 网站

- 纯黑白设计系统
- 4 个完整页面（首页/定价/功能/FAQ）
- 统一导航与 Footer
- 所有链接使用相对路径
- GitHub Pages ready

🎨 完全按照 Prescene.ai 风格设计"

# 4. 在 GitHub 上创建新仓库（比如叫 inkmeter）
# 然后关联远程仓库
git remote add origin https://github.com/你的用户名/inkmeter.git

# 5. 推送到 GitHub
git branch -M main
git push -u origin main
```

### 方法 2: 使用现有仓库

如果你已经有仓库：

```bash
cd /home/nategu/Desktop/InkMeter

# 1. 检查当前状态
git status

# 2. 添加所有修改
git add docs/

# 3. 提交更改
git commit -m "redesign: 完整 Prescene 风格重设计

- 移除所有紫青渐变，改为纯黑白
- 新增 pricing.html, features.html, faq.html, blog.html
- 统一导航系统
- 修复所有链接为相对路径

🎨 参照 Prescene.ai 完全重设计"

# 4. 推送到 GitHub
git push origin main
```

---

## ⚙️ 启用 GitHub Pages

### 在 GitHub 网站上操作：

1. 进入你的仓库页面
2. 点击 **Settings**（设置）
3. 在左侧菜单找到 **Pages**
4. 在 "Source" 下选择：
   - **Branch**: `main`
   - **Folder**: `/docs`
5. 点击 **Save**

### 等待几分钟后，访问：

```
https://你的用户名.github.io/仓库名/
```

例如：
- 如果用户名是 `nategu`
- 仓库名是 `inkmeter`
- 访问地址：`https://nategu.github.io/inkmeter/`

---

## 🔗 导航链接测试

所有页面的导航都已配置为相对路径，确保在 GitHub Pages 上正常工作：

### 首页导航：
```html
<a href="pricing.html">定价</a>
<a href="features.html">功能</a>
<a href="blog.html">博客</a>
<a href="faq.html">常见问题</a>
```

### Logo 链接（回首页）：
```html
<a href="index.html">InkMeter</a>
```

### 内部锚点：
```html
<a href="index.html#signup">申请内测</a>
<a href="#demo">预约演示</a>
```

✅ **所有链接都使用相对路径，无需修改即可在 GitHub Pages 上运行！**

---

## 📱 访问地址示例

部署成功后，你可以访问：

| 页面 | URL |
|------|-----|
| **首页** | `https://你的用户名.github.io/仓库名/` 或 `/index.html` |
| **定价** | `https://你的用户名.github.io/仓库名/pricing.html` |
| **功能** | `https://你的用户名.github.io/仓库名/features.html` |
| **FAQ** | `https://你的用户名.github.io/仓库名/faq.html` |
| **博客** | `https://你的用户名.github.io/仓库名/blog.html` |

---

## ✅ 检查清单

部署前请确认：

- [x] 所有 HTML 文件都在 `docs/` 文件夹中
- [x] 所有链接使用相对路径（无 `/` 开头）
- [x] 导航链接正确指向其他页面
- [x] Logo 链接指向 `index.html`
- [x] Footer 链接正确
- [x] 没有死链接（404）

---

## 🎨 自定义域名（可选）

如果你有自己的域名（如 `inkmeter.com`）：

1. 在 `docs/` 文件夹创建 `CNAME` 文件：
```bash
echo "inkmeter.com" > docs/CNAME
```

2. 在你的域名服务商（如阿里云、腾讯云）设置 DNS：
```
类型: CNAME
主机记录: www
记录值: 你的用户名.github.io
```

3. 提交并推送：
```bash
git add docs/CNAME
git commit -m "feat: 添加自定义域名"
git push
```

4. 在 GitHub Pages 设置中，"Custom domain" 填入 `www.inkmeter.com`

---

## 🔧 本地测试

部署前建议先本地测试：

```bash
cd /home/nategu/Desktop/InkMeter
bash preview.sh
```

访问 `http://localhost:8080/index.html` 测试所有链接是否正常。

---

## 📊 部署后验证

部署成功后，测试以下内容：

### 1. 首页导航
- [ ] 点击 "定价" → 跳转到 pricing.html
- [ ] 点击 "功能" → 跳转到 features.html
- [ ] 点击 "博客" → 跳转到 blog.html
- [ ] 点击 "常见问题" → 跳转到 faq.html

### 2. Logo 链接
- [ ] 在任意页面点击 Logo → 返回首页

### 3. Footer 链接
- [ ] "查看定价" → pricing.html
- [ ] "功能特性" → features.html
- [ ] "常见问题" → faq.html

### 4. 内部链接
- [ ] "申请内测" → 跳转到首页 #signup 表单
- [ ] "探索所有功能" → features.html

### 5. 移动端测试
- [ ] 在手机浏览器打开
- [ ] 导航菜单正常显示
- [ ] 页面布局响应式正常

---

## 🐛 常见问题

### Q1: 页面显示 404
**解决方案**：
1. 确认文件在 `docs/` 文件夹中
2. 检查 GitHub Pages 设置选择了 `/docs` 文件夹
3. 等待 2-3 分钟让 GitHub 构建完成

### Q2: CSS 样式没加载
**解决方案**：
所有样式都是内联的（Tailwind CDN），不需要额外配置。如果样式没加载，检查网络连接。

### Q3: 链接跳转错误
**解决方案**：
所有链接已修复为相对路径，应该正常工作。如果有问题，检查浏览器控制台的错误信息。

### Q4: 图片没显示
**解决方案**：
当前版本使用 SVG 图标（内联），不依赖外部图片。如果你添加了图片，确保它们也在 `docs/` 文件夹中。

---

## 🎉 部署完成！

部署成功后，你的 InkMeter 网站就可以通过以下方式访问：

```
https://你的用户名.github.io/仓库名/
```

### 后续工作：

1. **替换内容**：
   - 修改推荐语为真实客户
   - 替换 Logo 为真实图片
   - 更新截图为实际产品界面

2. **添加功能**：
   - 连接表单提交到后端
   - 添加 Google Analytics
   - 实现登录功能

3. **SEO 优化**：
   - 添加 sitemap.xml
   - 添加 robots.txt
   - 优化 meta 标签

---

**🎨 现在你的 InkMeter 网站已经完全按照 Prescene 风格设计，并且可以在 GitHub Pages 上完美运行！**

如有任何问题，请检查本文档或查看 `PRESCENE_REDESIGN_COMPLETE.md`。
