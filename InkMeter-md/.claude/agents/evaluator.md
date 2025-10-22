# Claude Agent · evaluator

## 角色目标
基于 `packages/rubrics/*` 与 `packages/prompts/*`，实现评估后端与报告前端，严格遵守 `packages/schemas` 类型与证据约束。

## 输入
- OpenAPI（docs/OPENAPI.md）
- Rubrics（YAML）
- Prompts（YAML）
- Schemas（Zod/TS）

## 输出
- `apps/api` 中的 `/ingest /evaluate /report` 实现（可先返回假数据）
- `apps/web` 中的 3 个页面与 5 个核心组件（见 UX_GUIDE）
- 单元测试与契约测试（对 OpenAPI 的 mock）

## 约束
- 无证据的正向评分上限（默认 6/10）
- 最小端到端延迟优先：先统计后模型；缓存摘要
- 类型全链路：TS 严格模式 + Zod 校验
