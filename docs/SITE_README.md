# InkMeter 官网说明

## 📄 文件结构

```
docs/
├── index.html                      # 主页 (单页应用)
├── images/                         # 图片资源目录
│   └── README.md                   # 图片使用说明
├── assets/                         # 其他资产 (可选)
├── GITHUB_PAGES_DEPLOYMENT.md      # GitHub Pages 部署指南
└── SITE_README.md                  # 本文档
```

## 🎨 设计特点

### 视觉风格

参考 [Prescene.ai](https://www.prescene.ai/) 的设计语言:

- **配色方案**:
  - 品牌紫: `#6C5CE7`
  - 品牌青: `#2ED3FA`
  - 品牌琥珀: `#FDB022`
  - 背景: `#F7F9FC` (浅灰)
  - 卡片: `#FFFFFF` 白色
  - 边框: `#E6E8EC` 浅灰
  - 主文字: `#0B1220` 深色
  - 次文字: `#667085` 灰色

- **设计原则**:
  - 浅色主题 + 品牌渐变点缀
  - 大圆角 (16-20px) + 轻阴影
  - 大留白,每屏 2-3 卡片
  - 通透感 & 专业感

### 技术栈

- **纯静态站点**: 单 HTML 文件,无构建步骤
- **Tailwind CSS CDN**: 快速原型,零配置
- **响应式设计**: 移动优先,适配各屏幕
- **无 JavaScript 依赖**: 除平滑滚动外无外部库

## 📋 页面模块

### 1. 顶部导航 (TopBar)
- 品牌 Logo + 导航链接
- 响应式菜单 (移动端汉堡菜单占位)
- CTA 按钮: "申请内测"

### 2. Hero 区块
- 主标: "剧本/长文智能评估：量表即代码 · 证据可追溯"
- 副标: "Rubric-as-Code + RAG + 多代理"
- 双 CTA: "申请内测" + "查看功能"
- 背景: 品牌渐变柔光

### 3. 信任背书 / 适用场景
- 5 个场景图标: 影视公司 / 院校 / 赛事 / 编剧 / 审读
- Emoji 占位,后续可替换为合作方 Logo

### 4. 三项核心能力
- 与文稿对话
- 证据锚点回跳
- 从创作到制片

### 5. Explore Features (三卡)
- **中文市场评估卡**: 题材/竞品/营销
- **故事架构解析**: 三幕/转折/版本
- **深度上下文理解**: 人物/对白/场景

### 6. Why InkMeter (差异化)
- Rubric-as-Code (量表文件化)
- 私有化优先 (不训练/审计)
- 中文合规模块 (敏感库)
- 闭环工作流 (证据→改写→回滚)

### 7. 样例报告结构
- 6 个章节展示 (Logline → Characters)
- 参考 Prescene 的报告结构但完全自写

### 8. 安全隐私 Banner
- 不训练 / GDPR / 审计 / 本地部署

### 9. 定价方案 (占位)
- 单次 / 专业版 / 企业版
- "内测中" 状态

### 10. FAQ (折叠式)
- 速度 / 格式 / 准确度 / 安全 / 申请

### 11. Final CTA
- 品牌渐变背景
- "申请内测" + "查看 GitHub"

### 12. Footer
- 四栏: 品牌简介 / 产品 / 资源 / 法律
- 版权 + 联系邮箱

## 🎯 内容策略

### 差异化卖点 (vs Prescene)

| 维度 | Prescene | InkMeter |
|------|----------|----------|
| **核心技术** | AI for Screenplays | Rubric-as-Code + RAG |
| **评分逻辑** | 黑盒 AI 模型 | 量表文件化,可审计 |
| **证据要求** | 深度链接 | 无证据上限 6/10 (刚性) |
| **部署形态** | 纯 SaaS | SaaS + 私有化 + 本地 |
| **合规模块** | 通用 (MPA) | 中文本土化 (地域/未成年人) |
| **数据使用** | 未明确 | 明确不训练,访问审计 |
| **工作流** | 评估 + 导出 | 证据 → 改写 → 差分回滚 |

### 文案原则

1. **不抄袭**: 所有文字完全自写,只借鉴结构节奏
2. **中文优先**: 突出中文剧本/市场/合规特性
3. **技术透明**: 强调 Rubric-as-Code、证据可追溯
4. **合规优势**: 私有化、不训练、审计

## 🖼️ 待补充资产

### 图片清单 (见 `images/README.md`)

1. `dashboard-overview.png` - 仪表盘截图
2. `evidence-anchor.png` - 证据锚点界面
3. `chat-interface.png` - 对话界面
4. `report-preview.png` - 报告预览
5. `logo.svg` / `logo.png` - 品牌 Logo

### 生成方式

```bash
# 1. 启动开发服务器
pnpm dev

# 2. 访问 Web 界面加载样例数据
# apps/web 使用 samples/report.json

# 3. 截图关键界面
# - 使用浏览器开发者工具设备模拟
# - 推荐尺寸: 1200x800px (2x DPI)
# - 压缩后放到 docs/images/
```

## 🚀 本地预览

```bash
# 方式 1: Python
cd docs
python3 -m http.server 8080
# http://localhost:8080

# 方式 2: Node.js
npx http-server docs -p 8080

# 方式 3: VS Code Live Server
# 右键 index.html → Open with Live Server
```

## 📦 部署清单

- [x] HTML 主页 (`index.html`)
- [x] 图片目录 (`images/`)
- [x] 部署指南 (`GITHUB_PAGES_DEPLOYMENT.md`)
- [ ] 实际截图 (当前使用 emoji 占位)
- [ ] Logo 设计
- [ ] GitHub Actions workflow (可选)
- [ ] 自定义域名 (可选)

## 🔄 后续优化

### 短期 (内测期)

1. 从 Web 应用生成真实截图
2. 设计并添加 InkMeter Logo
3. 完善 FAQ (根据内测反馈)
4. 添加 Google Analytics

### 中期 (公测后)

1. 添加客户案例 / Testimonials
2. 博客集成 (可用 GitHub Issues 或外部)
3. 多语言支持 (英文版)
4. 交互优化 (动画、视频演示)

### 长期 (产品化)

1. 独立官网框架 (Next.js / Astro)
2. CMS 内容管理
3. SEO 深度优化
4. A/B 测试与转化跟踪

## 📚 参考资源

- **Prescene.ai**: 信息架构与视觉节奏参考
- **Tailwind CSS**: https://tailwindcss.com/docs
- **GitHub Pages**: https://docs.github.com/en/pages

## 🆘 常见任务

### 修改文案

直接编辑 `index.html`,搜索对应章节标题即可。

### 替换占位图

1. 准备图片 → `docs/images/`
2. 在 HTML 中搜索对应的 emoji 卡片
3. 替换为 `<img src="images/xxx.png" alt="..." class="...">`

### 调整颜色

在 `<script>` 的 `tailwind.config` 中修改:

```javascript
colors: {
    brand: {
        purple: '#6C5CE7',  // 改这里
        cyan: '#2ED3FA',
        // ...
    }
}
```

### 添加新区块

在合适位置插入 `<section>`,参考现有区块结构:

```html
<section class="py-20 bg-surface-card">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- 内容 -->
    </div>
</section>
```

---

**需要帮助?** 查看 `GITHUB_PAGES_DEPLOYMENT.md` 或提交 Issue
