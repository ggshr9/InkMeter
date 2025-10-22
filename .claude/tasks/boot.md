# Task · repo bootstrap

## 目标
在当前仓库拉起一个可运行的 MVP 骨架（web+api+schemas+docs），并附带假数据用于演示。

## 步骤
1. 创建 Monorepo：pnpm + turbo；设置 workspace
2. 生成 `packages/schemas`（Zod + TS 类型）
3. 将 docs/OPENAPI.md 中的 YAML 另存为 `docs/OPENAPI.yaml`，用 openapi-generator 生成 `packages/clients`
4. 在 `apps/api` 实现三端点（先用内置假数据）
5. 在 `apps/web` 实现三个页面：总览 / 文档详情 / 设置；接入 shadcn/ui；暗色主题
6. 加入 `scripts`：`dev`（web+api 并发）/ `typecheck` / `test` / `build`
7. CI：.github/workflows/ci.yml 运行 lint/typecheck/test/build
8. 产出：README 更新运行命令；导出一份 `samples/report.json`

## 验收
- `pnpm dev` 可同时启动 web+api
- `/report/{task_id}` 返回符合 `EvalReport` 的 JSON（使用假数据）
- 网页能展示雷达、问题卡、证据锚点（假跳转）
