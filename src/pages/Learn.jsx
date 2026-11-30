import { Link } from 'react-router-dom'
import { LESSONS } from '../data.js'
import { useStoredState } from '../lib/storage.js'

export default function Learn() {
  const [done] = useStoredState('uxbench.done', [])

  return (
    <div className="wrap page">
      <h1 className="h1">教材</h1>
      <p className="lead">1本5分ほど。考え方と、画面に落とすときの目安をまとめています。</p>

      <ul className="lesson-list">
        {LESSONS.map((l) => (
          <li key={l.id}>
            <Link to={`/learn/${l.id}`} className="lesson-row">
              <span className="lesson-title">
                {l.title}
                {done.includes(l.id) && <span className="done">読了</span>}
              </span>
              <span className="lesson-sum">{l.summary}</span>
              <span className="lesson-meta">{l.level}・約{l.minutes}分</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
