import React from 'react'
import report from '../../../samples/report.json'

export default function App() {
  const scores = Object.entries(report.scores)
  return (
    <div style={{fontFamily:'Inter, system-ui', color:'#e6e8ea', background:'#0b0c10', minHeight:'100vh', padding:'24px'}}>
      <h1 style={{margin:0}}>InkMeter · Demo</h1>
      <p style={{color:'#9aa3af'}}>Title: {report.doc_meta.title} · Scenes: {report.doc_meta.scenes}</p>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:'12px'}}>
        {scores.map(([k,v]) => (
          <div key={k} style={{background:'#14161a', border:'1px solid #1f232b', borderRadius:16, padding:16}}>
            <div style={{fontSize:12, color:'#9aa3af'}}>{k}</div>
            <div style={{fontSize:28}}>{v.toFixed(1)}</div>
          </div>
        ))}
      </div>
      <h2>Issues</h2>
      <ul>
        {report.issues.map((it:any)=> (
          <li key={it.id}>
            <strong>[{it.severity}] {it.dimension}</strong>: {it.summary}
          </li>
        ))}
      </ul>
    </div>
  )
}
