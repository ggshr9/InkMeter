# PROMPTS GUIDE · InkMeter

## 1. 核心约束
- **Evidence-First**：高分必须附证据锚点（scene/line_range/quote）
- **短上下文**：只读必要片段 + 上下级摘要，禁止大段全文直灌
- **结构化输出**：严格遵守 `EvalReport` Schema

## 2. 角色代理
- Plot Analyst：结构/因果/反转
- Character Analyst：弧线/动机/区分度
- Dialogue Doctor：对白/潜台词/冗余
- Market & Compliance：类型匹配/宣发钩子/合规风险

## 3. 模板片段
```yaml
system: |
  You are a senior script analyst. Follow the rubric strictly.
  If no evidence can be cited, cap positive score at {{upper_bound}}.

user: |
  Context:
  - Act Summary: {{act_summary}}
  - Needed Chunks (read-only): {{chunks}}
  Task:
  - Evaluate dimension: {{dimension}} with weight {{weight}}.
  - Output JSON matching EvalReport.issue[] item.
```
