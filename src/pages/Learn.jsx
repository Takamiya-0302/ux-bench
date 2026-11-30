import LessonRow from '../components/LessonRow.jsx'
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
            <LessonRow lesson={l} done={done.includes(l.id)} />
          </li>
        ))}
      </ul>
    </div>
  )
}
