import { useEffect, useMemo, useRef, useState } from 'react'
import MiniUI from '../components/MiniUI.jsx'
import { CATEGORIES, GALLERY } from '../data.js'
import { useStoredState } from '../lib/storage.js'

export default function Gallery() {
  const [category, setCategory] = useState('すべて')
  const [query, setQuery] = useState('')
  const [onlySaved, setOnlySaved] = useState(false)
  const [saved, setSaved] = useStoredState('uxbench.saved', [])
  const [openId, setOpenId] = useState(null)

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GALLERY.filter((g) => {
      if (category !== 'すべて' && g.category !== category) return false
      if (onlySaved && !saved.includes(g.id)) return false
      if (!q) return true
      return (g.title + g.note + g.points.join('')).toLowerCase().includes(q)
    })
  }, [category, query, onlySaved, saved])

  const toggle = (id) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  const open = GALLERY.find((g) => g.id === openId)

  const reset = () => {
    setCategory('すべて')
    setQuery('')
    setOnlySaved(false)
  }

  return (
    <div className="wrap page">
      <h1 className="h1">ギャラリー</h1>
      <p className="lead">画面パターンと、使いやすい理由。気に入ったものは保存しておけます。</p>

      <div className="filters">
        <input
          className="input"
          type="search"
          placeholder="キーワードで探す(例: エラー、ボタン)"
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
          {items.map((g) => (
            <li key={g.id} className="card">
              <button type="button" className="card-hit" onClick={() => setOpenId(g.id)} aria-label={`${g.title}の詳細を開く`}>
                <MiniUI kind={g.kind} accent={g.accent} />
              </button>
              <div className="card-body">
                <p className="tag">{g.category}</p>
                <h2 className="h3">{g.title}</h2>
                <p>{g.note}</p>
                <button
                  type="button"
                  className={'save' + (saved.includes(g.id) ? ' is-on' : '')}
                  aria-pressed={saved.includes(g.id)}
                  onClick={() => toggle(g.id)}
                >
                  {saved.includes(g.id) ? '保存済み' : '保存'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <Detail
          item={open}
          isSaved={saved.includes(open.id)}
          onSave={() => toggle(open.id)}
          onClose={() => setOpenId(null)}
        />
      )}
    </div>
  )
}

function Detail({ item, isSaved, onSave, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dlg = ref.current
    if (dlg && !dlg.open) dlg.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dlg-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="dialog-body">
        <div className="dialog-preview"><MiniUI kind={item.kind} accent={item.accent} /></div>
        <div className="dialog-text">
          <p className="tag">{item.category}</p>
          <h2 className="h2" id="dlg-title">{item.title}</h2>
          <p>{item.note}</p>
          <h3 className="h3">使いやすい理由</h3>
          <ul className="bullets">
            {item.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="dialog-actions">
            <button type="button" className="btn" onClick={onSave}>
              {isSaved ? '保存を外す' : '保存する'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => ref.current.close()}>閉じる</button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
