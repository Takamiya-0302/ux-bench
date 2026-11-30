import { Link } from 'react-router-dom'

// 教材の一覧の1行。「読む」ボタンを押しても、行のどこを押しても教材が開く。
export default function LessonRow({ lesson: l, done = false }) {
  return (
    <div className="lesson-row">
      <span className="lesson-title">
        {l.title}
        {done && <span className="done">読了</span>}
      </span>
      <span className="lesson-sum">{l.summary}</span>
      <span className="lesson-meta">{l.level}・約{l.minutes}分</span>
      <Link
        to={`/learn/${l.id}`}
        className="btn btn-sm read-btn"
        aria-label={`「${l.title}」を${done ? 'もう一度' : ''}読む`}
      >
        {done ? 'もう一度読む' : '読む'}
      </Link>
    </div>
  )
}
