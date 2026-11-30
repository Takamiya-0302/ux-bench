import { Link } from 'react-router-dom'
import { PROJECTS } from '../data.js'

export default function Portfolio() {
  return (
    <div className="wrap page">
      <h1 className="h1">制作実績</h1>
      {PROJECTS.length === 0 ? (
        <div className="empty">
          <h2 className="h3">制作実績は準備中です</h2>
          <p>公開できる制作物がそろったら、ここに載せます。</p>
          <Link className="btn" to="/gallery">ギャラリーを見る</Link>
        </div>
      ) : (
        <ul className="project-list">
          {PROJECTS.map((p) => (
            <li key={p.id} className="project">
              <div className="project-swatch" style={{ background: p.tone }} aria-hidden="true" />
              <div>
                <p className="tag">{p.kind}</p>
                <h2 className="h2">{p.title}</h2>
                <p>{p.summary}</p>
                <p>{p.detail}</p>
                <ul className="stack" aria-label="使った技術">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
