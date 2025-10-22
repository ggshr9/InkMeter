# 图片资源说明

本目录存放 InkMeter 官网所需的图片资源。

## 所需图片清单

### 功能截图 (建议尺寸)

1. **dashboard-overview.png** (1200x800px)
   - 仪表盘概览截图
   - 包含雷达分数图、问题卡片、曲线预览
   - 用于 Hero 区域或功能展示

2. **evidence-anchor.png** (1200x800px)
   - 证据锚点回跳界面
   - 展示从评分到原文的深度链接
   - 用于"证据锚点回跳"功能卡

3. **chat-interface.png** (1200x800px)
   - 与文稿对话界面
   - 展示智能问答功能
   - 用于"与文稿对话"功能卡

4. **report-preview.png** (1200x800px)
   - 完整报告预览
   - 展示报告结构和内容
   - 用于样例报告区块

### Logo 与品牌

5. **logo.svg** 或 **logo.png** (512x512px)
   - InkMeter 品牌 Logo
   - 透明背景
   - 用于导航栏和页脚

6. **logo-text.svg** 或 **logo-text.png**
   - Logo + 文字组合
   - 用于特定场景

### 占位图生成

在正式截图准备好之前,可以使用以下方式:

1. **使用在线占位图服务**
   - https://placeholder.com/
   - https://via.placeholder.com/1200x800/6C5CE7/FFFFFF?text=Feature+Screenshot

2. **使用 emoji + 渐变背景**(当前 HTML 已采用)
   - 无需额外图片资源
   - 快速原型验证

3. **从现有项目生成截图**
   - 运行 `pnpm dev` 启动 Web 界面
   - 使用 `samples/report.json` 加载样例数据
   - 截取关键界面

## 图片优化建议

- 格式: PNG (截图) / SVG (Logo)
- 压缩: 使用 TinyPNG 或 ImageOptim
- 尺寸: 2x retina 显示,实际展示时缩放 50%
- 命名: 小写字母 + 连字符,语义化

## 替换步骤

当正式图片准备好后,在 `index.html` 中搜索:

```html
<!-- 占位图标记 -->
<div class="aspect-video bg-gradient-to-br from-brand-purple/10 to-brand-cyan/10 rounded-xl mb-6 flex items-center justify-center">
    <span class="text-4xl">📊</span>
</div>
```

替换为:

```html
<img src="images/dashboard-overview.png" alt="仪表盘概览" class="w-full rounded-xl mb-6">
```
