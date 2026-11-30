import { Link } from 'react-router-dom'
import SpecDemo from '../components/SpecDemo.jsx'
import MiniUI from '../components/MiniUI.jsx'
import LessonRow from '../components/LessonRow.jsx'
import { GALLERY, LESSONS } from '../data.js'

const SECTIONS = [
  { to: '/gallery', title: 'ギャラリー', text: '画面パターンを集めて、なぜ使いやすいのかを一言で添えています。' },
  { to: '/parts', title: 'UI部品', text: 'ボタンやモーダルなどの名前を、動かしながら確かめて、コードもコピーできます。' },
  { to: '/colors', title: '配色提案', text: '好きな色を選ぶと、色彩の法則にしたがって相性の良い色を提案します。' },
  { to: '/motion', title: 'アニメーション', text: '動き方と長さを体験し、16種類のアニメーションを動かしてコードを確かめられます。' },
  { to: '/learn', title: '教材', text: 'フィッツの法則やコントラストなど、基本の考え方を短くまとめました。' },
  { to: '/tools', title: 'ツール', text: '配色の組み合わせ、コントラスト比、文字サイズの段階を計算できます。' },
]

export default function Home() {
  const picks = GALLERY.slice(0, 3)
  const lessons = LESSONS.slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 className="display">触って、測って、<br />わかるUI/UX。</h1>
            <p className="lead">
              ボタンの余白を動かすと、押しやすさが数字で返ってきます。
              ギャラリー、UI部品、配色、教材、ツールを、ひとつの作業場にまとめました。
            </p>
            <div className="hero-actions">
              <Link className="btn" to="/gallery">ギャラリーを見る</Link>
              <Link className="btn btn-ghost" to="/tools">ツールを使う</Link>
            </div>
          </div>
          <SpecDemo />
        </div>
      </section>

      <section className="wrap block">
        <ul className="section-list">
          {SECTIONS.map((s) => (
            <li key={s.to}>
              <Link to={s.to} className="section-link">
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block">
        <div className="block-head">
          <h2 className="h2">最近のパターン</h2>
          <Link to="/gallery" className="text-link">ギャラリーをすべて見る</Link>
        </div>
        <ul className="card-grid">
          {picks.map((g) => (
            <li key={g.id} className="card">
              <Link to={`/gallery/${g.id}`} className="card-link" tabIndex={-1} aria-hidden="true">
                <MiniUI kind={g.kind} accent={g.accent} />
              </Link>
              <div className="card-body">
                <h3 className="h3 card-title"><Link to={`/gallery/${g.id}`}>{g.title}</Link></h3>
                <p>{g.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block">
        <div className="block-head">
          <h2 className="h2">まず読む教材</h2>
          <Link to="/learn" className="text-link">教材をすべて見る</Link>
        </div>
        <ul className="lesson-list">
          {lessons.map((l) => (
            <li key={l.id}>
              <LessonRow lesson={l} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
