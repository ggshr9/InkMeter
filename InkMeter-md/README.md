# InkMeter (墨尺)

现代化文本评估与改写引擎：以 **Rubric-as-Code** + **RAG** + **Multi‑Agent** 为核心，对剧本/长文做结构评分、问题卡片与证据定位，并生成可执行改写。

- 证据可追溯：每条结论绑定场次/行号/引用
- 长文稳健：结构化分块 + 分层摘要 + 检索回溯（RAG）
- 现代界面：雷达分、节奏/情绪曲线、人物热力、版本对比
- Claude Code 友好：Rubric/Prompt 文件化，自动生成 SDK/类型

## Quickstart（仓库建议结构）
```
apps/ web · api
packages/ schemas · rubrics · prompts · ui · design-tokens · clients
docs/ PRD.md · OPENAPI.md · ARCHITECTURE.md · UX_GUIDE.md · RUBRIC_GUIDE.md
.claude/ agents · tasks · checklists
```

## 核心 API
- `POST /ingest` 上传并解析文档
- `POST /evaluate` 触发评估（rubric 可配）
- `GET /report/{task_id}` 拉取结构化评估结果

## 目标与非目标
- ✅ 做“结构化、可回溯、可执行”的评估与改写建议
- ❌ 不做重型排期/预算（仅导出接口预留）

## 许可与隐私
默认不开启“用于训练”。支持本地/私有化部署，PII 脱敏与访问审计。

## 状态
- Stage: MVP 设计稿与接口合同已就绪
- 要求：Node 18+/PNPM、Postgres、对象存储（S3 兼容）、向量库（pgvector/Milvus）
