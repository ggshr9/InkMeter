import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'

const server = http.createServer((req, res) => {
  const { method, url: reqUrl } = req
  res.setHeader('Content-Type', 'application/json; charset=utf-8')

  if (method === 'POST' && reqUrl === '/ingest') {
    res.end(JSON.stringify({ scenes: 86, words: 118000, entities: ['夏小芸','裴阙'] }))
    return
  }
  if (method === 'POST' && reqUrl === '/evaluate') {
    res.end(JSON.stringify({ task_id: 'eval_demo_001' }))
    return
  }
  if (method === 'GET' && reqUrl?.startsWith('/report/')) {
    const data = fs.readFileSync(path.resolve(process.cwd(), '../../samples/report.json'), 'utf-8')
    res.end(data)
    return
  }
  res.statusCode = 404
  res.end(JSON.stringify({ error: 'Not Found' }))
})

const PORT = process.env.PORT || 8787
server.listen(PORT, () => {
  console.log(`InkMeter API running at http://localhost:${PORT}`)
})
