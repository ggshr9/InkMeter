# DEPLOYMENT · InkMeter

## 1. 环境
- Node 18+ / PNPM / Postgres 14+ / 向量库（pgvector 或 Milvus）
- 对象存储：S3 兼容（MinIO 可本地）

## 2. 配置
- `.env`：数据库、对象存储、向量库、模型 Key、开关项
- Feature Flags：`RUBRIC_VERSION`、`RAG_STRATEGY`、`MODEL_PROFILE`

## 3. 形态
- SaaS：多租户（org/project/role）
- 私有化：Tauri 桌面壳或 Docker Compose 一键起

## 4. 运维
- 观测：Prometheus/Grafana；结构化日志；告警
- 备份：数据库 + 对象存储生命周期策略
