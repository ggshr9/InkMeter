# ENGINEERING GUIDE · InkMeter

## 1. Monorepo
- `pnpm` + `turbo`；workspace：apps/*、packages/*、docs/*
- 严格 TS；端到端用 Zod 校验

## 2. 目录建议
```
apps/
  web/ (Next.js/Vite)
  api/ (Hono/FastAPI)
packages/
  schemas/ (Zod + TS 类型导出)
  rubrics/ (YAML/JSON 量表)
  prompts/ (YAML 指令模板)
  ui/ (React 组件库)
  design-tokens/ (tokens.json)
  clients/ (由 OpenAPI 生成)
```

## 3. 编码约定
- 不直接在 UI 层调用 fetch：统一走 `packages/clients`
- 错误处理：统一 `Result<T, E>` 模式与错误码枚举
- 日志：api 层结构化日志 + request-id 贯穿
- Feature Flag：量表版本/rag 策略/模型选择的可切换

## 4. 测试
- 单测：schemas/ui
- 契约：对 OpenAPI 的 mock 响应
- 端到端：假数据跑通核心用户流程

## 5. 观测
- 指标：延迟/成本/命中率/错误码分布
- Tracing：ingest→evaluate→report 全链路 tracing-id
