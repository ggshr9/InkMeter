# OPENAPI · InkMeter

> 三端点够跑 MVP，OpenAPI 可用于生成前后端 SDK。

```yaml
openapi: 3.0.3
info: { title: InkMeter API, version: 0.1.0 }
paths:
  /ingest:
    post:
      summary: Upload and parse document
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/IngestReq' }
      responses:
        '200': { description: OK, content: { application/json: { schema: { $ref: '#/components/schemas/IngestRes' }}}}
  /evaluate:
    post:
      summary: Run evaluation with rubric
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/EvalReq' }
      responses:
        '200': { description: OK, content: { application/json: { schema: { $ref: '#/components/schemas/TaskAck' }}}}
  /report/{task_id}:
    get:
      summary: Fetch evaluation report
      parameters: [{ in: path, name: task_id, required: true, schema: { type: string }}]
      responses:
        '200': { description: OK, content: { application/json: { schema: { $ref: '#/components/schemas/EvalReport' }}}}
components:
  schemas:
    IngestReq:
      type: object
      required: [doc_id, content]
      properties:
        doc_id: { type: string }
        format: { type: string, enum: [fdx, fountain, docx, txt, pdf] }
        content: { type: string, description: "base64 or plain text" }
    IngestRes:
      type: object
      properties:
        scenes: { type: integer }
        words: { type: integer }
        entities: { type: array, items: { type: string } }
    EvalReq:
      type: object
      required: [doc_id, rubric_id]
      properties:
        doc_id: { type: string }
        rubric_id: { type: string }
        options:
          type: object
          properties:
            fast_mode: { type: boolean, default: true }
            return_curves: { type: array, items: { type: string } }
    TaskAck:
      type: object
      required: [task_id]
      properties:
        task_id: { type: string }
    EvalReport:
      type: object
      properties:
        doc_meta: { $ref: '#/components/schemas/DocMeta' }
        scores: { type: object, additionalProperties: { type: number } }
        issues: { type: array, items: { $ref: '#/components/schemas/Issue' } }
        curves: { type: object, additionalProperties:
          { type: array, items: { type: array, items: [ {type: number},{type: number} ] } } }
    DocMeta:
      type: object
      properties:
        title: { type: string }
        words: { type: integer }
        scenes: { type: integer }
        genre: { type: array, items: { type: string } }
    Issue:
      type: object
      properties:
        id: { type: string }
        dimension: { type: string }
        severity: { type: string, enum: [low, medium, high] }
        summary: { type: string }
        evidence:
          type: array
          items: { type: object, properties:
            { scene: {type: integer}, line_range: {type: string}, quote: {type: string} } }
        suggestion: { type: string }
        rewrite_example: { type: string }
```

**EvalReport 示例**
```json
{
  "doc_meta": {"title":"第一案","words":118000,"scenes":86,"genre":["suspense"]},
  "scores":{"structure":7.4,"conflict":7.9,"characters":7.1,"pacing":6.6,"dialogue":7.8,"market_fit":7.2,"compliance_risk":0.2},
  "issues":[{"id":"ISSUE-024","dimension":"structure","severity":"high","summary":"第二幕55%-65%缺少强驱动","evidence":[{"scene":24,"line_range":"2351-2410"}],"suggestion":"在S24加入反派主动出击","rewrite_example":"（台词/场面草案）"}],
  "curves":{"tension":[[1,0.2],[2,0.35],[3,0.8]]}
}
```
