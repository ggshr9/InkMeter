# RUBRIC GUIDE · InkMeter

## 1. 原则
- 量表即代码（YAML/JSON），版本化管理
- 结论必须有证据：没有证据的正向评价设置上限分
- 维度权重可配；类型化模板（悬疑/爱情/微短剧…）

## 2. YAML 结构
```yaml
id: tv_crime_v1
dimensions:
  - key: structure
    weight: 0.2
    rubric:
      asks:
        - "三幕/五幕是否完备？45%-55%是否有强转折？"
        - "铺垫是否在结尾回收？"
      evidence_required: true
  - key: conflict
    weight: 0.2
  - key: characters
    weight: 0.2
  - key: dialogue
    weight: 0.2
  - key: market_fit
    weight: 0.2
scoring_rules:
  no_evidence_upper_bound: 6.0
```

## 3. 输出字段（Issue）
- `dimension`/`severity`/`summary`
- `evidence[]`: `scene` `line_range` `quote?`
- `suggestion` + `rewrite_example?`

## 4. 示例 Rubric（微短剧 v1）
```yaml
id: short_drama_v1
dimensions:
  - key: hook_first_30s
    weight: 0.25
    rubric:
      asks:
        - "前30秒是否形成强悬念/反转/冲突？"
      evidence_required: true
  - key: conflict_density
    weight: 0.25
  - key: character_archetype_clarity
    weight: 0.2
  - key: dialogue_punch
    weight: 0.15
  - key: compliance_risk
    weight: 0.15
scoring_rules:
  no_evidence_upper_bound: 6.0
```
