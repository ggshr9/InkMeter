# DESIGN SYSTEM · InkMeter

## 1. 设计原则
- **Modern Minimal**：少即是多，信息优先级清晰
- **Evidence First**：结论永远伴随证据与跳转
- **Motion with Purpose**：动效只为状态转换/层级变化服务

## 2. Design Tokens（建议）
```json
{
  "color": {
    "bg": { "default": "#0b0c10", "elevated": "#14161a" },
    "fg": { "primary": "#e6e8ea", "muted": "#9aa3af", "brand": "#7c5cff" },
    "border": { "subtle": "#1f232b" }
  },
  "radius": { "lg": 16, "xl": 24, "full": 999 },
  "spacing": { "xs": 4, "sm": 8, "md": 12, "lg": 16, "xl": 24 },
  "font": { "sans": "Inter, system-ui, -apple-system, Segoe UI, Roboto" }
}
```

## 3. 组件基线（shadcn/ui 扩展）
- 原子：Button/Badge/Card/Tooltip/Tabs/Tag/Progress
- 复合：ScoreCard/IssueCard/CurvesPanel/ScriptReader
- 模板：OverviewPage/DocDetailPage/ComparePage/SettingsPage

## 4. 无障碍
- 对比度≥4.5:1；焦点环可见；语义化标签；键盘路径覆盖主要操作
