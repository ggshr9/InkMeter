# InkMeter 内容优化方案
基于 ChatGPT 建议的完整改进版本

## 🎯 核心定位调整

### 原版本
```
剧本智能评估系统
基于 Rubric-as-Code 的专业剧本分析工具
```

### 优化版本
```
证据驱动的剧本评估引擎
3 分钟生成可执行的评估报告
结构评分、问题卡与改写建议，附场次/行号锚点，版本对比一目了然
```

**关键改进**：
- ✅ 定位收敛："证据驱动" 而非 "全能"
- ✅ 强调结果："3 分钟" + "可执行"
- ✅ 具体功能："场次/行号锚点" 而非空泛描述
- ✅ Rubric-as-Code 退居二线，作为方法论背书

---

## 📊 目标用户优先级展示

### 用户故事卡片设计

```html
<!-- P1: 制作公司/开发制片 -->
<div class="user-story-card priority-1">
  <span class="badge">核心用户</span>
  <h4>制作公司/开发制片</h4>
  <p class="scenario">每月收到 50+ 剧本投递，需要快速筛选有潜力的项目</p>
  <div class="pain-points">
    <p>😫 痛点：</p>
    <ul>
      <li>人工评审慢（2-3 周）且成本高（¥5000+/剧本）</li>
      <li>初筛标准不统一，难以横向对比</li>
      <li>缺乏结构化数据支持投资决策</li>
    </ul>
  </div>
  <div class="value">
    <p>✨ InkMeter 价值：</p>
    <ul>
      <li>3 分钟快速初筛，成本降至 ¥199</li>
      <li>统一量表，多剧本对比一目了然</li>
      <li>证据锚点 + 市场对标，决策有据可依</li>
    </ul>
  </div>
  <p class="roi">💰 ROI：筛选效率提升 10 倍，成本降低 95%</p>
</div>

<!-- P1b: 赛事主办方 -->
<div class="user-story-card priority-1b">
  <span class="badge">重点场景</span>
  <h4>赛事主办方</h4>
  <p class="scenario">收到 500+ 参赛剧本，需要公正、高效、可审计的初筛</p>
  <div class="pain-points">
    <p>😫 痛点：</p>
    <ul>
      <li>评委工作量巨大，进度难控</li>
      <li>评审标准一致性难保证</li>
      <li>结果需要可审计，应对争议</li>
    </ul>
  </div>
  <div class="value">
    <p>✨ InkMeter 价值：</p>
    <ul>
      <li>批量初筛，工作量减少 70%</li>
      <li>Rubric 版本化，评审标准透明</li>
      <li>每条评分附证据锚点，可审计可复核</li>
    </ul>
  </div>
  <p class="roi">💰 ROI：赛事周期缩短 50%，争议减少 80%</p>
</div>

<!-- P2: 职业编剧 -->
<div class="user-story-card priority-2">
  <span class="badge">增长用户</span>
  <h4>职业编剧</h4>
  <p class="scenario">剧本初稿完成，需要专业反馈指导改写</p>
  <div class="pain-points">
    <p>😫 痛点：</p>
    <ul>
      <li>缺少及时、专业的反馈</li>
      <li>不确定哪些地方需要修改</li>
      <li>改写后不知道是否有改进</li>
    </ul>
  </div>
  <div class="value">
    <p>✨ InkMeter 价值：</p>
    <ul>
      <li>即时获得专业评估（3 分钟）</li>
      <li>问题卡片直接定位到场次/行号</li>
      <li>版本对比，改写效果量化可见</li>
    </ul>
  </div>
  <p class="roi">💰 ROI：改写效率提升 3 倍，少走弯路</p>
</div>

<!-- P3: 院校 -->
<div class="user-story-card priority-3">
  <span class="badge">长期伙伴</span>
  <h4>影视院校</h4>
  <p class="scenario">编剧课程每学期 50+ 学生提交作业，需要标准化评估</p>
  <div class="pain-points">
    <p>😫 痛点：</p>
    <ul>
      <li>老师批改工作量大，反馈不及时</li>
      <li>评分标准主观，学生不服</li>
      <li>无法横向对比学生作品</li>
    </ul>
  </div>
  <div class="value">
    <p>✨ InkMeter 价值：</p>
    <ul>
      <li>学生即时获得反馈，教学效率提升</li>
      <li>评估标准透明，学生信服</li>
      <li>老师可自定义教学 Rubric</li>
    </ul>
  </div>
  <p class="roi">💰 ROI：教学质量提升，学生满意度提高</p>
</div>
```

---

## 🔧 "How it Works" 模块

### 标题
```
工作流程 · 3 步到位
```

### 3 步流程

```html
<section class="how-it-works">
  <div class="step">
    <div class="step-number">1</div>
    <h3>上传剧本</h3>
    <p class="format-support">
      支持多种格式：FDX / Fountain / DOCX / TXT / PDF
    </p>
    <div class="visual">
      [上传界面截图 - 拖拽上传 + 格式图标]
    </div>
  </div>

  <div class="step">
    <div class="step-number">2</div>
    <h3>自动分析</h3>
    <p class="process">
      • 自动拆分场/幕结构<br>
      • 抽取人物与对白风格<br>
      • 仅读取必要片段（高效节省成本）
    </p>
    <div class="visual">
      [分析进度界面 - 进度条 + 正在分析的模块]
    </div>
  </div>

  <div class="step">
    <div class="step-number">3</div>
    <h3>生成报告</h3>
    <p class="output">
      • 结构化评分（结构/人物/对白/节奏）<br>
      • 问题卡片（点击回跳原文场次/行号）<br>
      • 改写建议（一键生成候选方案）<br>
      • 版本对比（改写前后差分展示）
    </p>
    <div class="visual">
      [报告界面截图 - 带证据锚点的问题卡片]
    </div>
  </div>
</section>
```

---

## 🛡️ "Trust Bar" 可信承诺

```html
<section class="trust-bar">
  <h3>可信承诺</h3>
  <div class="promises">
    <div class="promise-item">
      <div class="icon">🔒</div>
      <h4>默认不用于训练</h4>
      <p>您的剧本不会被用于模型训练，数据安全可控</p>
    </div>

    <div class="promise-item">
      <div class="icon">👥</div>
      <h4>组织/项目/角色访问控制</h4>
      <p>支持团队协作，权限精细化管理</p>
    </div>

    <div class="promise-item">
      <div class="icon">📌</div>
      <h4>报告均附证据锚点</h4>
      <p>每条评价都能点击回跳到原文，不是空洞评论</p>
    </div>

    <div class="promise-item">
      <div class="icon">📋</div>
      <h4>量表版本可审计</h4>
      <p>Rubric 版本化管理，评审标准变更可追踪</p>
    </div>
  </div>
</section>
```

---

## 📊 竞争对比表格

### 对比 1: InkMeter vs 通用 AI (ChatGPT)

```html
<section class="comparison-table">
  <h3>InkMeter vs 通用 AI</h3>
  <table>
    <thead>
      <tr>
        <th>维度</th>
        <th>通用 AI (ChatGPT 等)</th>
        <th>InkMeter</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>证据追溯</strong></td>
        <td>❌ 多为自由文本，无锚点</td>
        <td>✅ 结论必须附场/行/引用锚点</td>
      </tr>
      <tr>
        <td><strong>一致性/复现</strong></td>
        <td>❌ Prompt 微调即结果飘移</td>
        <td>✅ Rubric 版本化，结果可复验</td>
      </tr>
      <tr>
        <td><strong>长文稳健性</strong></td>
        <td>⚠️ 容易丢失上下文</td>
        <td>✅ 场/幕切块 + 分层摘要 + 必要片段</td>
      </tr>
      <tr>
        <td><strong>团队协同</strong></td>
        <td>❌ 难以统一口径</td>
        <td>✅ 组织/量表/阈值/审批流</td>
      </tr>
      <tr>
        <td><strong>部署方式</strong></td>
        <td>⚠️ 公有云为主</td>
        <td>✅ 本地/私有化可选</td>
      </tr>
    </tbody>
  </table>
</section>
```

### 对比 2: InkMeter vs 人工 Coverage

```html
<section class="comparison-table">
  <h3>InkMeter vs 人工评审</h3>
  <table>
    <thead>
      <tr>
        <th>维度</th>
        <th>人工 Coverage</th>
        <th>InkMeter</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>速度/成本</strong></td>
        <td>❌ 慢（2-3 周）、成本高（¥5000+）</td>
        <td>✅ 分钟级、成本可控（¥199）</td>
      </tr>
      <tr>
        <td><strong>一致性</strong></td>
        <td>⚠️ 因人而异，标准难统一</td>
        <td>✅ 量表统一，版本留痕</td>
      </tr>
      <tr>
        <td><strong>证据链</strong></td>
        <td>⚠️ 文字描述为主，难以定位</td>
        <td>✅ 点击回跳原文（场次/行号）</td>
      </tr>
      <tr>
        <td><strong>可比性</strong></td>
        <td>❌ 横向对比难</td>
        <td>✅ 多剧本对比 + 指标矩阵</td>
      </tr>
      <tr>
        <td><strong>可执行性</strong></td>
        <td>⚠️ 依赖个人经验</td>
        <td>✅ 问题卡片 → 改写候选 → 差分回滚</td>
      </tr>
    </tbody>
  </table>

  <div class="note">
    <p>💡 <strong>最佳实践</strong>：InkMeter 用于初筛和辅助建议，重要阶段建议结合人工复核</p>
  </div>
</section>
```

---

## ✨ "为什么选 InkMeter" 模块

```html
<section class="why-inkmeter">
  <h2>为什么选择 InkMeter</h2>

  <div class="reasons-grid">
    <div class="reason-card">
      <div class="icon">📌</div>
      <h3>证据刚性</h3>
      <p class="main">结论必须附锚点；无证据的正向评价有上限</p>
      <p class="detail">
        每条建议都能点击回跳到具体场次/行号/引用，不是凭空评价。
        系统设计上限制无证据的高分评价，确保评估可信。
      </p>
    </div>

    <div class="reason-card">
      <div class="icon">📋</div>
      <h3>Rubric-as-Code</h3>
      <p class="main">量表文件化，口径可审计与 A/B</p>
      <p class="detail">
        评分标准像配置文件一样可读（YAML/JSON），版本化管理，
        可以对比不同 Rubric 的评估差异，确保标准一致、可复现。
      </p>
      <div class="tech-note">
        <code>rubrics/market-oriented-v1.yaml</code><br>
        <code>rubrics/art-focused-v2.yaml</code>
      </div>
    </div>

    <div class="reason-card">
      <div class="icon">🇨🇳</div>
      <h3>中文场景优化</h3>
      <p class="main">对白风格、地域合规、题材对标更贴合</p>
      <p class="detail">
        针对中文剧本特点优化：<br>
        • 对白风格识别（书面语/口语/方言）<br>
        • 地域合规检测（敏感话题/审查风险）<br>
        • 题材对标（国内市场/受众/竞品）
      </p>
    </div>

    <div class="reason-card">
      <div class="icon">🔐</div>
      <h3>本地/私有化</h3>
      <p class="main">默认不训练，审计可追踪</p>
      <p class="detail">
        • 默认不使用您的剧本训练模型<br>
        • 支持本地部署/私有云部署<br>
        • 完整审计日志，数据访问可追踪<br>
        • 支持 SSO 单点登录和合规模块
      </p>
    </div>
  </div>
</section>
```

---

## 🎨 Features 三卡（优化版）

```html
<section class="features-three-cards">
  <h2>核心能力</h2>

  <!-- Card 1: 对话式交互 -->
  <div class="feature-card">
    <div class="feature-visual">
      [视频/截图：对话界面]
    </div>
    <h3>与剧本对话</h3>
    <p class="description">
      像和资深编辑交流一样，提出问题、生成报告与改写建议
    </p>
    <div class="use-cases">
      <h4>应用场景：</h4>
      <ul>
        <li>"第二幕节奏是否合理？"</li>
        <li>"主角人物弧光是否完整？"</li>
        <li>"这个场次的对白是否过于冗长？"</li>
      </ul>
    </div>
    <div class="tech-highlight">
      <p>💡 基于 RAG 技术，只读取必要片段，减少"想当然"错误</p>
    </div>
  </div>

  <!-- Card 2: 证据锚点 -->
  <div class="feature-card highlight">
    <div class="feature-visual">
      [视频：点击问题卡片 → 跳转到原文场次]
    </div>
    <h3>直达原文</h3>
    <p class="description">
      每条洞察深链场次/行号/引用，定位更快
    </p>
    <div class="example">
      <div class="issue-card">
        <h4>⚠️ 问题：第二幕转折点不明显</h4>
        <p>建议在第 52 页增加情节反转</p>
        <button class="anchor-link">
          📍 跳转到 INT. 咖啡厅 - 第52页
        </button>
      </div>
    </div>
    <div class="value-prop">
      <p>✨ 不再是空洞评价，每条建议都有据可查</p>
    </div>
  </div>

  <!-- Card 3: 全流程支持 -->
  <div class="feature-card">
    <div class="feature-visual">
      [多阶段流程图]
    </div>
    <h3>从创作到制片</h3>
    <p class="description">
      结构/人物/对白分析 → 市场对标与可拍性评估
    </p>
    <div class="phases">
      <div class="phase">
        <h4>📝 创作阶段</h4>
        <ul>
          <li>结构完整性</li>
          <li>人物弧光</li>
          <li>对白质量</li>
          <li>节奏把控</li>
        </ul>
      </div>
      <div class="phase">
        <h4>💼 制作决策</h4>
        <ul>
          <li>题材对标</li>
          <li>市场潜力</li>
          <li>可拍性评估</li>
          <li>预算指导</li>
        </ul>
      </div>
    </div>
  </div>
</section>
```

---

## 📊 "市场化评分" 说明优化

### 原版本
```
市场化评分卡
```

### 优化版本

```html
<section class="market-scoring">
  <div class="beta-badge">Beta</div>
  <h3>题材对标评分</h3>

  <div class="what-it-is">
    <h4>这是什么？</h4>
    <p>
      结合题材热度、受众基数、相似作品与宣发钩子做启发式评分，
      帮助快速了解剧本的市场潜力方向。
    </p>
  </div>

  <div class="scoring-dimensions">
    <h4>评分维度：</h4>
    <ul>
      <li>📊 <strong>题材热度</strong>：该题材在当前市场的关注度</li>
      <li>👥 <strong>受众基数</strong>：潜在观众规模估算</li>
      <li>🎬 <strong>相似作品对标</strong>：同类型作品的市场表现</li>
      <li>📢 <strong>宣发钩子</strong>：故事中可用于营销的亮点</li>
    </ul>
  </div>

  <div class="important-note">
    <h4>⚠️ 重要说明</h4>
    <p class="warning">
      这是<strong>对比/发现问题的工具</strong>，<strong>并非票房预测</strong>。
    </p>
    <p class="explanation">
      市场表现受众多因素影响（演员、导演、制作质量、档期、宣发等），
      本功能仅提供题材层面的参考数据，不应作为投资决策的唯一依据。
    </p>
  </div>

  <div class="use-case">
    <h4>💡 使用建议</h4>
    <p>
      • 横向对比多个剧本的市场潜力方向<br>
      • 识别剧本中可强化的宣发点<br>
      • 结合其他评估维度综合决策
    </p>
  </div>
</section>
```

---

## ❓ FAQ 优化版

```html
<section class="faq">
  <h2>常见问题</h2>

  <div class="faq-item">
    <h3>Q: 支持哪些剧本格式？</h3>
    <p>A: 支持以下格式：</p>
    <ul>
      <li><strong>FDX</strong> (Final Draft)</li>
      <li><strong>Fountain</strong> (纯文本剧本格式)</li>
      <li><strong>DOCX</strong> (Word 文档)</li>
      <li><strong>TXT</strong> (纯文本)</li>
      <li><strong>PDF</strong> (需 OCR 识别，准确度稍低)</li>
    </ul>
  </div>

  <div class="faq-item">
    <h3>Q: 多久能出结果？</h3>
    <p>A: 取决于选择的分析模式：</p>
    <ul>
      <li><strong>快速版</strong>：3-5 分钟（基础结构分析）</li>
      <li><strong>深入分析</strong>：10-30 分钟（异步通知，包含市场对标等）</li>
    </ul>
  </div>

  <div class="faq-item">
    <h3>Q: 评估结果是否可靠？</h3>
    <p>A: 我们通过以下方式确保可靠性：</p>
    <ul>
      <li>✅ <strong>证据刚性</strong>：所有高分结论都附证据锚点，可回溯验证</li>
      <li>✅ <strong>Rubric 版本化</strong>：评估标准可审计，结果可复现</li>
      <li>✅ <strong>限制无根据评价</strong>：系统设计上限制无证据的正向评价</li>
      <li>⚠️ <strong>建议结合人工</strong>：重要阶段建议人工复核</li>
    </ul>
  </div>

  <div class="faq-item highlight">
    <h3>Q: 我的剧本会被用来训练模型吗？</h3>
    <p>A: <strong>默认不会</strong>。我们承诺：</p>
    <ul>
      <li>🔒 您的剧本默认不会用于模型训练</li>
      <li>🔐 支持本地部署/私有云部署</li>
      <li>📋 所有数据访问有审计日志可追踪</li>
      <li>✅ 您拥有数据的完全控制权</li>
    </ul>
  </div>

  <div class="faq-item">
    <h3>Q: 能否自定义评分标准？</h3>
    <p>A: <strong>可以</strong>。我们提供：</p>
    <ul>
      <li>📋 <strong>预设量表</strong>：市场导向、艺术导向、教学导向等</li>
      <li>✏️ <strong>自定义 Rubric</strong>：上传您的 YAML/JSON 评估文件</li>
      <li>🔄 <strong>版本管理</strong>：可保存多个 Rubric 版本并切换</li>
      <li>📊 <strong>A/B 对比</strong>：同一剧本用不同 Rubric 评估并对比</li>
    </ul>
  </div>

  <div class="faq-item">
    <h3>Q: InkMeter 与人工评审的关系？</h3>
    <p>A: 我们的定位是<strong>"初筛 + 辅助建议"</strong>，而非替代人工：</p>
    <ul>
      <li>✅ <strong>快速初筛</strong>：从 100 个剧本中筛出 10 个值得深入评审的</li>
      <li>✅ <strong>辅助改写</strong>：为编剧提供结构化的改进建议</li>
      <li>✅ <strong>标准化评估</strong>：为评委提供统一的评分基准</li>
      <li>⚠️ <strong>建议人工复核</strong>：重要决策（如投资/签约）建议结合资深编辑/制片人意见</li>
    </ul>
  </div>

  <div class="faq-item">
    <h3>Q: 支持团队协作吗？</h3>
    <p>A: 支持。团队版/企业版提供：</p>
    <ul>
      <li>👥 组织/项目/角色权限管理</li>
      <li>💬 评审批注与讨论</li>
      <li>📊 团队评估数据汇总</li>
      <li>🔄 审批流与工作流配置</li>
    </ul>
  </div>
</section>
```

---

## 💰 Pricing 定价页

```html
<section class="pricing">
  <h2>定价方案</h2>
  <p class="subtitle">选择适合您的方案，随时升级或降级</p>

  <div class="pricing-grid">
    <!-- 单次 -->
    <div class="pricing-card">
      <h3>单次评估</h3>
      <div class="price">
        <span class="amount">¥199</span>
        <span class="unit">/剧本</span>
      </div>
      <ul class="features">
        <li>✅ 快速评估报告（3-5 分钟）</li>
        <li>✅ 基础结构分析</li>
        <li>✅ 证据锚点回跳</li>
        <li>✅ PDF 报告下载</li>
        <li>❌ 版本对比</li>
        <li>❌ 改写建议</li>
      </ul>
      <button class="cta">立即购买</button>
      <p class="best-for">💡 适合：偶尔评估剧本的个人用户</p>
    </div>

    <!-- 专业版 -->
    <div class="pricing-card recommended">
      <div class="badge">推荐</div>
      <h3>专业版</h3>
      <div class="price">
        <span class="amount">¥199</span>
        <span class="unit">/月</span>
      </div>
      <ul class="features">
        <li>✅ <strong>3 个剧本/月</strong></li>
        <li>✅ 深入分析（含市场对标）</li>
        <li>✅ 证据锚点回跳</li>
        <li>✅ <strong>版本对比</strong></li>
        <li>✅ <strong>改写建议</strong></li>
        <li>✅ 分享链接（评审协作）</li>
        <li>✅ 优先处理队列</li>
      </ul>
      <button class="cta primary">开始试用</button>
      <p class="best-for">💡 适合：职业编剧、独立制片人</p>
    </div>

    <!-- 团队版 -->
    <div class="pricing-card">
      <h3>团队版</h3>
      <div class="price">
        <span class="amount">¥999</span>
        <span class="unit">/月</span>
      </div>
      <ul class="features">
        <li>✅ <strong>10 个剧本/月</strong></li>
        <li>✅ 所有专业版功能</li>
        <li>✅ <strong>团队协作</strong>（5 个席位）</li>
        <li>✅ <strong>权限管理</strong></li>
        <li>✅ <strong>审计日志</strong></li>
        <li>✅ 自定义 Rubric</li>
        <li>✅ 多剧本横向对比</li>
      </ul>
      <button class="cta">联系销售</button>
      <p class="best-for">💡 适合：制作公司、影视工作室</p>
    </div>

    <!-- 企业版 -->
    <div class="pricing-card enterprise">
      <h3>企业/赛事版</h3>
      <div class="price">
        <span class="amount">定制</span>
      </div>
      <ul class="features">
        <li>✅ <strong>按量计费</strong>（批量折扣）</li>
        <li>✅ 所有团队版功能</li>
        <li>✅ <strong>私有化部署</strong></li>
        <li>✅ <strong>SSO 单点登录</strong></li>
        <li>✅ <strong>合规模块</strong></li>
        <li>✅ 专属客户成功经理</li>
        <li>✅ SLA 服务保障</li>
      </ul>
      <button class="cta">联系销售</button>
      <p class="best-for">💡 适合：大型制作公司、赛事主办方、院校</p>
    </div>
  </div>

  <div class="pricing-notes">
    <h4>💡 定价说明</h4>
    <ul>
      <li>所有方案均支持<strong>月付/年付</strong>（年付享 8 折优惠）</li>
      <li>专业版/团队版支持<strong> 7 天无理由退款</strong></li>
      <li>剩余额度可累计到下月（最多累计 3 个月）</li>
      <li>超出额度可单独购买评估次数（¥99/剧本）</li>
    </ul>
  </div>
</section>
```

---

## 📄 样例报告展示

```html
<section class="sample-report">
  <h2>评估报告样例</h2>
  <p class="subtitle">查看 InkMeter 生成的专业评估报告结构</p>

  <div class="report-preview">
    <div class="report-toc">
      <h3>📋 报告目录</h3>
      <ul>
        <li>
          <span class="section-number">1</span>
          <strong>Logline</strong>
          <span class="badge">一句话故事</span>
        </li>
        <li>
          <span class="section-number">2</span>
          <strong>Summary</strong>
          <span class="badge">剧情概要</span>
        </li>
        <li>
          <span class="section-number">3</span>
          <strong>Evaluation</strong>
          <span class="badge">综合评估</span>
          <ul class="subsections">
            <li>3.1 结构完整性 <span class="score">8.5/10</span></li>
            <li>3.2 人物弧光 <span class="score">7.2/10</span></li>
            <li>3.3 对白质量 <span class="score">8.0/10</span></li>
            <li>3.4 节奏把控 <span class="score">6.8/10</span></li>
          </ul>
        </li>
        <li>
          <span class="section-number">4</span>
          <strong>Market Potential</strong>
          <span class="badge beta">市场潜力 (Beta)</span>
        </li>
        <li>
          <span class="section-number">5</span>
          <strong>Feasibility</strong>
          <span class="badge">可拍性评估</span>
        </li>
        <li>
          <span class="section-number">6</span>
          <strong>Characters</strong>
          <span class="badge">人物分析</span>
        </li>
        <li>
          <span class="section-number">7</span>
          <strong>Issues & Suggestions</strong>
          <span class="badge">问题与建议</span>
        </li>
      </ul>
    </div>

    <div class="report-screenshots">
      <h3>📸 报告截图示例</h3>

      <div class="screenshot">
        <img src="/images/report-evaluation.png" alt="评估部分截图">
        <p class="caption">
          <strong>评估部分</strong>：结构化评分 + 证据锚点
        </p>
      </div>

      <div class="screenshot">
        <img src="/images/report-issues.png" alt="问题卡片截图">
        <p class="caption">
          <strong>问题卡片</strong>：点击可跳转到原文场次/行号
        </p>
      </div>
    </div>
  </div>

  <div class="cta-section">
    <button class="cta-button">查看完整报告示例 (PDF)</button>
  </div>
</section>
```

---

## 🎨 技术术语通俗化对照表

| 原术语 | 通俗化表达 | 类比/解释 |
|--------|----------|---------|
| **Rubric-as-Code** | 把评分表写成可读文件 | 像配置项一样可改、可版本回溯，所以标准一致、可复现 |
| **证据锚点** | 每条建议都能点回原文 | 场次/行号/引用，不是空口评价 |
| **RAG 技术** | 只读必要片段 | 分工角色评估，减少成本和"想当然" |
| **市场化评分** | 题材对标评分 | 同类题材、受众基数、宣发钩子 + 启发式指标（不是票房预测） |
| **深度语境理解** | 理解中文剧本特点 | 对白风格、地域合规、题材对标 |
| **版本对比** | 改写前后差分展示 | 像 Git diff 一样看到修改了什么 |

---

## 🚀 实施建议

### 优先级 P0（立即实施）

1. **Hero Section 文案替换**
   - 标题改为"证据驱动的剧本评估引擎"
   - 副标题突出"3 分钟" + "证据锚点"

2. **添加 How it Works（3 步流程）**
   - 视觉化展示工作流程
   - 降低理解门槛

3. **添加竞争对比表格**
   - vs 通用 AI
   - vs 人工 Coverage

4. **优化"市场化评分"说明**
   - 明确 Beta 标识
   - 强调"不是票房预测"

### 优先级 P1（短期优化）

5. **添加用户故事卡片**
   - 展示 4 类目标用户的痛点和价值

6. **添加 Trust Bar（可信承诺）**
   - 4 条核心承诺

7. **优化 FAQ**
   - 使用新的问题和回答

8. **添加样例报告展示**
   - 报告目录 + 2 张截图

### 优先级 P2（中期完善）

9. **完善定价页**
   - 4 个定价方案
   - 清晰的适用场景

10. **添加"为什么选 InkMeter"模块**
    - 4 大理由 + 详细说明

---

## 📝 内容清单

### 需要创建的新模块

- [ ] How it Works (3 步流程)
- [ ] Trust Bar (可信承诺)
- [ ] 竞争对比表格 x2
- [ ] 用户故事卡片 x4
- [ ] 为什么选 InkMeter
- [ ] 样例报告展示
- [ ] 优化版 FAQ
- [ ] 优化版 Pricing

### 需要修改的现有模块

- [ ] Hero Section 文案
- [ ] Features 三卡
- [ ] 市场化评分说明
- [ ] Testimonials（基于真实用户故事调整）

### 需要准备的素材

- [ ] 报告截图 x2（评估部分 + 问题卡片）
- [ ] 工作流程图 x3（上传/分析/报告）
- [ ] 对话界面截图
- [ ] 证据锚点演示视频
- [ ] 完整报告示例 PDF

---

这份优化方案完全基于 ChatGPT 的建议，将所有改进点具体化为可实施的内容。接下来我可以帮你创建新的 HTML 文件，实现这些优化。
