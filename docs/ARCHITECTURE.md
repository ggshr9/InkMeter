# ARCHITECTURE · InkMeter

## 1. 组件
- Web（React + Tailwind + shadcn/ui，PWA）
- API（Node/Hono 或 FastAPI）—— 提供 /ingest /evaluate /report
- Orchestrator（DAG/LangGraph）—— 多代理并行评估与裁决
- Vector DB（pgvector/Milvus）—— RAG 与多索引（语义+关键词）
- Object Store —— 文稿/片段/报告（S3 兼容）
- Postgres —— 元数据、任务队列、审计日志

## 2. 数据流（文本）
```
Upload → Parse(AST/Entities) → Stats → RAG(Index) → Agents(Map/Reduce)
→ Judge(Fuse) → Report(JSON) → Visualize(Front-end)
```

## 3. 长文策略
- 按场/幕切块；跨块索引（角色/设定/时间线）
- Scene→Beat→Act→Global 结构化摘要（Map-Reduce）
- 检索：角色向量 + 倒排词（人名/设定/时间/道具）
- 滑窗一致性（3–5 场）→ 冲突触发全局回溯

## 4. 证据与可追溯
- 所有结论携带 `doc_hash/scene_id/line_range`
- “无证据上限”：正向评分若无证据，分数上限（如 6/10）

## 5. 观测与成本
- SLO：P95 ≤ 90s、成功率≥99%
- 降本：先统计后模型；摘要/Embedding 缓存；温度低样本少

## 6. 存储设计（简版 ER）
- `documents(doc_id, title, hash, meta)`
- `chunks(doc_id, chunk_id, scene_id, start_line, end_line, text)`
- `embeddings(doc_id, chunk_id, vec)`
- `reports(report_id, doc_id, created_at, scores, curves)`
- `issues(issue_id, report_id, scene_id, severity, summary, evidence, suggestion)`
