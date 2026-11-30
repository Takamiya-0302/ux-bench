import { Link, useParams } from 'react-router-dom'
import { LESSONS } from '../data.js'
import { useStoredState } from '../lib/storage.js'

export default function Lesson() {
  const { id } = useParams()
  const index = LESSONS.findIndex((l) => l.id === id)
  const lesson = LESSONS[index]
  const [done, setDone] = useStoredState('uxbench.done', [])
  const [checked, setChecked] = useStoredState('uxbench.check.' + id, [])

  if (!lesson) {
    return (
      <div className="wrap page">
        <h1 className="h1">教材が見つかりません</h1>
        <Link className="btn" to="/learn">教材の一覧へ</Link>
      </div>
    )
  }

  const next = LESSONS[index + 1]
  const isDone = done.includes(id)
  const toggleCheck = (c) =>
    setChecked((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))
  const toggleDone = () =>
    setDone((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  return (
    <article className="wrap page prose">
      <p><Link to="/learn" className="text-link">教材の一覧</Link></p>
      <h1 className="h1">{lesson.title}</h1>
      <p className="lead">{lesson.summary}</p>
      <p className="meta">{lesson.level}・約{lesson.minutes}分</p>

      {lesson.sections.map((s) => (
        <section key={s.h}>
          <h2 className="h2">{s.h}</h2>
          <p>{s.p}</p>
        </section>
      ))}

      <section className="checklist">
        <h2 className="h2">自分の画面を確かめる</h2>
        <ul>
          {lesson.check.map((c) => (
            <li key={c}>
              <label>
                <input type="checkbox" checked={checked.includes(c)} onChange={() => toggleCheck(c)} />
                <span>{c}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="meta">{checked.length} / {lesson.check.length} 項目</p>
      </section>

      <div className="lesson-actions">
        <button type="button" className={'btn' + (isDone ? ' btn-ghost' : '')} onClick={toggleDone}>
          {isDone ? '読了を外す' : '読了にする'}
        </button>
        {next && <Link className="btn btn-ghost" to={`/learn/${next.id}`}>次: {next.title}</Link>}
      </div>
    </article>
  )
}
