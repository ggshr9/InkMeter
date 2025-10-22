# Review Checklist · UI/Code/Model

## UI
- [ ] 问题卡可跳回脚本锚点
- [ ] 深/浅色对比度达标，键盘可达
- [ ] 组件分层：原子→复合→页面，props 明确

## Code
- [ ] TS 严格，Zod 校验所有 I/O
- [ ] OpenAPI 客户端只在 `packages/clients`
- [ ] 无硬编码密钥；`.env.example` 完整

## Model/RAG
- [ ] 只读必要片段；无证据的正向评价 ≤ 上限
- [ ] 分层摘要 + RAG 命中率日志化
- [ ] 缓存：摘要/Embedding；成本面板可见
