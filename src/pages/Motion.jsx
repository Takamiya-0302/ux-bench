import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import DemoWithCode from '../components/DemoWithCode.jsx'
import { EASINGS, MOTIONS, MOTION_CATS } from '../motionData.js'

function prefersReduced() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

// cubic-bezier のカーブを描く(y は 1 を超えることがあるので余白を取る)
function Curve({ bez }) {
  const [x1, y1, x2, y2] = bez
  const W = 160, H = 160, PAD = 30
  // 1を超える(行き過ぎる)カーブも収まるよう、上下の余白を広げる
  const top = PAD + Math.max(0, Math.max(y1, y2) - 1) * H
  const bottom = PAD + Math.max(0, -Math.min(y1, y2)) * H
  const px = (x) => PAD + x * W
  const py = (y) => top + (1 - y) * H
  const d = `M${px(0)},${py(0)} C${px(x1)},${py(y1)} ${px(x2)},${py(y2)} ${px(1)},${py(1)}`
  return (
    <svg className="curve" viewBox={`0 0 ${W + PAD * 2} ${H + top + bottom}`} role="img" aria-label="イージングのカーブ(横軸が時間、縦軸が進み具合)">
      <rect x={PAD} y={top} width={W} height={H} className="curve-frame" />
      <line x1={px(0)} y1={py(0)} x2={px(x1)} y2={py(y1)} className="curve-handle" />
      <line x1={px(1)} y1={py(1)} x2={px(x2)} y2={py(y2)} className="curve-handle" />
      <path d={d} className="curve-line" />
      <circle cx={px(x1)} cy={py(y1)} r="4" className="curve-dot" />
      <circle cx={px(x2)} cy={py(y2)} r="4" className="curve-dot" />
      <text x={PAD} y={top + H + 20} className="curve-text">時間 →</text>
      <text x={2} y={top + 10} className="curve-text">進み</text>
    </svg>
  )
}

function Playground() {
  const [easingId, setEasingId] = useState('ease-out')
  const [duration, setDuration] = useState(300)
  const [atEnd, setAtEnd] = useState(false)
  const [copied, setCopied] = useState(false)
  const easing = EASINGS.find((e) => e.id === easingId)
  const [reduced] = useState(prefersReduced)
  const code = `transition: transform ${duration}ms ${easing.css};`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* 何もしない */
    }
  }

  return (
    <section className="playground" aria-labelledby="pg-title">
      <h2 className="h2" id="pg-title">イージングと長さを試す</h2>
      <p className="meta">「再生」を押すと、5種類の動き方を同じ長さで並べて比べられます。</p>
      {reduced && (
        <p className="pg-note">
          お使いの端末は「動きを減らす」設定になっています。この体験エリアは、再生を押したときだけ動きます。
        </p>
      )}

      <div className="lanes">
        {EASINGS.map((e) => (
          <div key={e.id} className={'lane' + (e.id === easingId ? ' is-on' : '')}>
            <span className="lane-name">{e.name}</span>
            <div className="lane-track">
              <span
                className="lane-ball"
                style={{
                  left: atEnd ? 'calc(100% - 24px)' : '0px',
                  transition: `left ${duration}ms ${e.css}`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pg-controls">
        <button type="button" className="btn" onClick={() => setAtEnd((v) => !v)}>
          再生({atEnd ? '戻す' : '進める'})
        </button>
        <label className="pg-slider">
          <span>長さ</span>
          <input type="range" min={100} max={1000} step={25} value={duration} onChange={(e) => setDuration(Number(e.target.value))} />
          <output>{duration}ms</output>
        </label>
      </div>

      <div className="pg-detail">
        <div className="chips" role="radiogroup" aria-label="詳しく見るイージング">
          {EASINGS.map((e) => (
            <button
              key={e.id}
              type="button"
              role="radio"
              aria-checked={e.id === easingId}
              className={'chip' + (e.id === easingId ? ' is-on' : '')}
              onClick={() => setEasingId(e.id)}
            >
              {e.name}
            </button>
          ))}
        </div>
        <div className="pg-explain">
          <Curve bez={easing.bez} />
          <div>
            <h3 className="h3">{easing.name}</h3>
            <p>{easing.note}</p>
            <pre className="code pg-code" tabIndex={0}>{code}</pre>
            <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>
              {copied ? 'コピーしました' : 'CSSをコピー'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const GUIDE = [
  ['スマホでの画面の切り替え', '300ms前後'],
  ['画面に入ってくる要素', '225ms前後(減速 ease-out)'],
  ['画面から出ていく要素', '195ms前後(加速 ease-in)'],
  ['パソコンの画面', '150〜200ms(スマホより短く)'],
  ['タブレットの画面', 'スマホより30%ほど長く'],
]

export default function Motion() {
  const [cat, setCat] = useState('すべて')
  const [query, setQuery] = useState('')

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MOTIONS.filter((m) => {
      if (cat !== 'すべて' && m.cat !== cat) return false
      if (!q) return true
      return [m.name, m.en, m.desc, m.when, ...m.alias].join(' ').toLowerCase().includes(q)
    })
  }, [cat, query])

  return (
    <div className="wrap page">
      <h1 className="h1">アニメーション</h1>
      <p className="lead">
        UIの動きにも名前と決まりごとがあります。動き方(イージング)と長さを体験してから、
        {MOTIONS.length}種類のアニメーションを実際に動かして、コードを確かめられます。
      </p>

      <Playground />

      <section className="block-tight">
        <h2 className="h2">長さの目安</h2>
        <p className="meta">
          Material Design(Google)のガイドラインにもとづく目安です。
          <Link to="/credits" className="text-link">出典</Link>
        </p>
        <table className="table guide-table">
          <thead><tr><th>場面</th><th>長さ</th></tr></thead>
          <tbody>
            {GUIDE.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}
          </tbody>
        </table>
        <p className="meta">
          自動で始まり5秒より長く動くものには、止める手段が必要です。操作で起きる動きは、端末の「動きを減らす」設定でオフにできるようにします(WCAG 2.2.2、2.3.3)。
        </p>
      </section>

      <div className="filters">
        <input
          className="input"
          type="search"
          placeholder="名前で探す(例: フェード、リップル、ふわっと)"
          aria-label="アニメーションの名前で探す"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="chips" role="group" aria-label="種類">
          {['すべて', ...MOTION_CATS].map((c) => (
            <button
              key={c}
              type="button"
              className={'chip' + (cat === c ? ' is-on' : '')}
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="count" role="status">{items.length}件のアニメーション</p>

      {items.length === 0 ? (
        <div className="empty">
          <h2 className="h3">見つかりませんでした</h2>
          <p>別の呼び名(例: 「ふわっと」「波紋」「ぶるぶる」)でも探してみてください。</p>
          <button type="button" className="btn" onClick={() => { setQuery(''); setCat('すべて') }}>条件をリセット</button>
        </div>
      ) : (
        <ul className="part-list">
          {items.map((m) => (
            <li key={m.id} className="part">
              <div className="part-info">
                <p className="tag">{m.cat}</p>
                <h2 className="h2">{m.name}</h2>
                <p className="part-en">{m.en}</p>
                <p>{m.desc}</p>
                <p className="part-when"><strong>使いどころ</strong>{m.when}</p>
                <dl className="motion-spec">
                  <div><dt>長さ</dt><dd>{m.dur}</dd></div>
                  <div><dt>動き方</dt><dd>{m.ease}</dd></div>
                </dl>
                <ul className="alias" aria-label="ほかの呼び名">
                  {m.alias.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </div>
              <DemoWithCode item={m} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
