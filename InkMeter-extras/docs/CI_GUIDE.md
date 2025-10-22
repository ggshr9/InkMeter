# CI 指南（GitHub Actions）
流水线步骤：Checkout → Setup PNPM/Node → Install → Typecheck → Lint → Build → Test。初期放宽失败（`|| true`）便于集成，稳定后移除，保证质量红线。
