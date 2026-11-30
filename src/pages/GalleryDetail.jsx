import { Link, useParams } from 'react-router-dom'
import DemoWithCode from '../components/DemoWithCode.jsx'
import { GALLERY } from '../data.js'
import { GALLERY_CODE } from '../galleryCode.js'
import { useStoredState } from '../lib/storage.js'

export default function GalleryDetail() {
  const { id } = useParams()
  const index = GALLERY.findIndex((g) => g.id === id)
  const g = GALLERY[index]
  const code = GALLERY_CODE[id]
  const [saved, setSaved] = useStoredState('uxbench.saved', [])

  if (!g || !code) {
    return (
      <div className="wrap page">
        <h1 className="h1">パターンが見つかりません</h1>
        <Link className="btn" to="/gallery">ギャラリーへ戻る</Link>
      </div>
    )
  }

  const isSaved = saved.includes(id)
  const toggle = () => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const prev = GALLERY[index - 1]
  const next = GALLERY[index + 1]
  const item = { ...code, name: g.title }

  return (
    <article className="wrap page">
      <p><Link to="/gallery" className="text-link">ギャラリー</Link></p>
      <div className="gd-head">
        <p className="tag">{g.category}</p>
        <h1 className="h1">{g.title}</h1>
        <p className="lead">{g.note}</p>
      </div>

      <div className="gd-layout">
        <div className="gd-info">
          <section>
            <h2 className="h3">使いやすい理由</h2>
            <ul className="bullets">
              {g.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="h3">使っているUI部品</h2>
            <p className="meta">押すと、UI部品辞典でその部品だけを動かして確かめられます。</p>
            <ul className="gd-parts">
              {code.parts.map((name) => (
                <li key={name}>
                  <Link to={`/parts?q=${encodeURIComponent(name)}`}>{name}</Link>
                </li>
              ))}
            </ul>
          </section>
          <button
            type="button"
            className={'save' + (isSaved ? ' is-on' : '')}
            aria-pressed={isSaved}
            onClick={toggle}
          >
            {isSaved ? '保存済み' : 'このパターンを保存'}
          </button>
        </div>

        <section aria-label="参考コード">
          <h2 className="h3">参考コード(実際に操作できます)</h2>
          <DemoWithCode key={id} item={item} lazy={false} codeOpen autoHeight />
        </section>
      </div>

      <nav className="gd-nav" aria-label="ほかのパターン">
        {prev ? <Link to={`/gallery/${prev.id}`}>前: {prev.title}</Link> : <span />}
        {next ? <Link to={`/gallery/${next.id}`}>次: {next.title}</Link> : <span />}
      </nav>
    </article>
  )
}
