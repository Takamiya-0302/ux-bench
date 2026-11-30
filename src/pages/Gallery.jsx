import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import MiniUI from '../components/MiniUI.jsx'
import { CATEGORIES, GALLERY } from '../data.js'
import { GALLERY_CODE } from '../galleryCode.js'
import { useStoredState } from '../lib/storage.js'

export default function Gallery() {
  const [category, setCategory] = useState('すべて')
  const [query, setQuery] = useState('')
  const [onlySaved, setOnlySaved] = useState(false)
  const [saved, setSaved] = useStoredState('uxbench.saved', [])

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GALLERY.filter((g) => {
      if (category !== 'すべて' && g.category !== category) return false
      if (onlySaved && !saved.includes(g.id)) return false
      if (!q) return true
      const parts = GALLERY_CODE[g.id]?.parts || []
      return [g.title, g.note, ...g.points, ...parts].join('').toLowerCase().includes(q)
    })
  }, [category, query, onlySaved, saved])

  const toggle = (id) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  const reset = () => {
    setCategory('すべて')
    setQuery('')
    setOnlySaved(false)
  }

  return (
    <div className="wrap page">
      <h1 className="h1">ギャラリー</h1>
      <p className="lead">
        {GALLERY.length}の画面パターンと、使いやすい理由。どのUI部品を組み合わせているかと、
        そのまま動く参考コードも見られます。気に入ったものは保存しておけます。
      </p>

      <div className="filters">
        <input
          className="input"
          type="search"
          placeholder="キーワードで探す(例: エラー、トースト、カード)"
          aria-label="キーワードで探す"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="chips" role="group" aria-label="カテゴリ">
          {['すべて', ...CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              className={'chip' + (category === c ? ' is-on' : '')}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
          <button
            type="button"
            className={'chip chip-save' + (onlySaved ? ' is-on' : '')}
            aria-pressed={onlySaved}
            onClick={() => setOnlySaved((v) => !v)}
          >
            保存済み({saved.length})
          </button>
        </div>
      </div>

      <p className="count" role="status">{items.length}件のパターン</p>

      {items.length === 0 ? (
        <div className="empty">
          <h2 className="h3">条件に合うパターンがありません</h2>
          <p>
            {onlySaved && saved.length === 0
              ? '気に入ったパターンの「保存」を押すと、ここに集まります。'
              : 'キーワードやカテゴリをゆるめて、もう一度探してみてください。'}
          </p>
          <button type="button" className="btn" onClick={reset}>条件をリセット</button>
        </div>
      ) : (
        <ul className="card-grid">
          {items.map((g) => {
            const parts = GALLERY_CODE[g.id]?.parts || []
            return (
              <li key={g.id} className="card">
                <Link to={`/gallery/${g.id}`} className="card-link" tabIndex={-1} aria-hidden="true">
                  <MiniUI kind={g.kind} accent={g.accent} />
                </Link>
                <div className="card-body">
                  <p className="tag">{g.category}</p>
                  <h2 className="h3 card-title"><Link to={`/gallery/${g.id}`}>{g.title}</Link></h2>
                  <p>{g.note}</p>
                  <div className="card-actions">
                    <Link className="btn btn-sm" to={`/gallery/${g.id}`}>コードと詳細を見る</Link>
                    <button
                      type="button"
                      className={'save' + (saved.includes(g.id) ? ' is-on' : '')}
                      aria-pressed={saved.includes(g.id)}
                      onClick={() => toggle(g.id)}
                    >
                      {saved.includes(g.id) ? '保存済み' : '保存'}
                    </button>
                  </div>
                  <p className="uses-count">UI部品 {parts.length}種類の組み合わせ</p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
