# RAG STRATEGY · InkMeter

## 1. 切块（Chunking）
- 以场/节拍为单位；保留角色/设定/时间标注
- chunk 元数据：`scene_id/start_line/end_line/characters/keywords`

## 2. 索引（Indexing）
- 语义向量（多模型可切换）+ 倒排索引（人名/术语/时间/道具）
- 多视角检索：按角色、设定、主题建立子索引

## 3. 提取（Retrieval）
- Top‑k + Diversification（MMR）；按窗口合并相邻 chunk
- 角色一致性：优先召回该角色所有关键场景

## 4. 记忆（Memory）
- 角色卡、世界规则、伏笔清单、未回收线索列表——长期持久化
- 新版本差分更新，复用摘要与向量

## 5. 一致性（Consistency）
- 滑窗 3–5 场校验口吻/时间/设定；冲突触发全局回溯
