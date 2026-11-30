import { useMemo, useState } from 'react'
import { ColorField, Swatch } from '../components/ColorField.jsx'
import { contrast, describeColor, hslToHex, normalizeHex, schemes, uiRoles } from '../lib/color.js'

const PRESETS = [
  ['青', '#2e5bff'],
  ['緑', '#0f9d77'],
  ['橙', '#e8590c'],
  ['赤', '#d6204f'],
  ['紫', '#7b4dff'],
  ['黄', '#f2b705'],
  ['茶', '#8a5a3c'],
]

function grade(ratio) {
  if (ratio >= 7) return { text: 'AAA', cls: 'pass' }
  if (ratio >= 4.5) return { text: 'AA 合格', cls: 'pass' }
  if (ratio >= 3) return { text: '大きな文字のみ', cls: 'warn' }
  return { text: '不足', cls: 'fail' }
}

export default function Colors() {
  const [input, setInput] = useState('#2e5bff')
  const [ruleId, setRuleId] = useState('complement')
  const hex = normalizeHex(input)

  const list = useMemo(() => (hex ? schemes(hex) : []), [hex])
  const info = useMemo(() => (hex ? describeColor(hex) : null), [hex])
  const current = list.find((s) => s.id === ruleId) || list[0]
  const roles = current ? uiRoles(current, hex) : null

  const random = () => {
    const h = Math.floor(Math.random() * 360)
    const s = 55 + Math.floor(Math.random() * 35)
    const l = 40 + Math.floor(Math.random() * 15)
    setInput(hslToHex(h, s, l))
  }

  return (
    <div className="wrap page">
      <h1 className="h1">配色提案</h1>
      <p className="lead">
        好きな色を1つ選ぶと、色彩の法則にしたがって、相性の良い色の組み合わせを8通り提案します。
        選んだ組み合わせは、画面の見本にそのまま当てはめて確かめられます。
      </p>

      <section className="picker" aria-label="基準の色">
        <ColorField label="基準の色" value={input} onChange={setInput} />
        <div className="presets" role="group" aria-label="よく使う色から選ぶ">
          {PRESETS.map(([n, c]) => (
            <button
              key={c}
              type="button"
              className="preset"
              style={{ background: c }}
              aria-label={n + ' ' + c}
              aria-pressed={hex === c}
              onClick={() => setInput(c)}
            />
          ))}
          <button type="button" className="btn btn-ghost btn-sm" onClick={random}>ランダム</button>
        </div>
      </section>

      {!hex || !info ? (
        <p className="empty-line">色を入力すると、提案が表示されます。</p>
      ) : (
        <>
          <section className="trait" aria-label="選んだ色の特徴">
            <div className="trait-chip" style={{ background: hex, color: info.onWhite >= 4.5 ? '#fff' : '#171a33' }}>
              {hex}
            </div>
            <div>
              <h2 className="h3">{info.tone}{info.name}({info.temp})</h2>
              <p>{info.impression}。<span className="note">(色の印象は一般的な傾向で、文化や文脈によって変わります)</span></p>
              <p className="meta">
                白い文字との比 {info.onWhite.toFixed(1)}:1 / 濃い文字との比 {info.onBlack.toFixed(1)}:1。
                この色の上には<strong>{info.label}</strong>文字が読みやすい色です。
              </p>
            </div>
          </section>

          <div className="scheme-layout">
            <ul className="scheme-list" aria-label="配色のルール">
              {list.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={'scheme' + (s.id === current.id ? ' is-on' : '')}
                    aria-pressed={s.id === current.id}
                    onClick={() => setRuleId(s.id)}
                  >
                    <span className="scheme-strip" aria-hidden="true">
                      {s.colors.map((c, i) => <i key={c + i} style={{ background: c }} />)}
                    </span>
                    <span className="scheme-name">{s.name}</span>
                    <span className="scheme-why">{s.why}</span>
                  </button>
                </li>
              ))}
            </ul>

            <Detail scheme={current} roles={roles} />
          </div>
        </>
      )}
    </div>
  )
}

function Detail({ scheme, roles }) {
  const [copied, setCopied] = useState(false)

  const checks = [
    ['本文(背景の上)', roles.text, roles.bg],
    ['ボタンの文字', roles.onMain, roles.main],
    ['アクセントの文字', roles.onAccent, roles.accent],
    ['補足の文字', roles.muted, roles.bg],
  ]

  const css = `:root {
  --color-bg: ${roles.bg};
  --color-surface: ${roles.surface};
  --color-text: ${roles.text};
  --color-muted: ${roles.muted};
  --color-border: ${roles.border};
  --color-main: ${roles.main};
  --color-on-main: ${roles.onMain};
  --color-accent: ${roles.accent};
  --color-on-accent: ${roles.onAccent};
}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* コピーできない環境では何もしない */
    }
  }

  return (
    <div className="scheme-detail">
      <h2 className="h2">{scheme.name}</h2>
      <p>{scheme.why}</p>
      <p className="use"><strong>使いどころ</strong>{scheme.use}</p>

      <h3 className="h3">配色の色</h3>
      <div className="scale">{scheme.colors.map((c, i) => <Swatch key={c + i} hex={c} />)}</div>

      <h3 className="h3">画面の見本</h3>
      <div className="pv" style={{ background: roles.bg, color: roles.text, borderColor: roles.border }}>
        <div className="pv-head" style={{ background: roles.main, color: roles.onMain }}>
          <strong>UX Bench</strong>
          <span>ホーム ギャラリー 教材</span>
        </div>
        <div className="pv-body">
          <span className="pv-tag" style={{ background: roles.accent, color: roles.onAccent }}>新着</span>
          <h4>配色の基本を学ぶ</h4>
          <p style={{ color: roles.muted }}>色は、多くても3色に絞ると、画面がまとまります。</p>
          <div className="pv-card" style={{ background: roles.surface, borderColor: roles.border }}>
            <span>カードの中の文字です。</span>
            <a href="#/colors" onClick={(e) => e.preventDefault()} style={{ color: roles.text }}>詳しく見る</a>
          </div>
          <div className="pv-actions">
            <button type="button" style={{ background: roles.main, color: roles.onMain }}>主ボタン</button>
            <button type="button" style={{ background: roles.surface, color: roles.text, borderColor: roles.main }}>副ボタン</button>
          </div>
        </div>
      </div>

      <h3 className="h3">面積の目安(70:25:5)</h3>
      <div className="ratio-bar" role="img" aria-label="背景70%、主役25%、アクセント5%">
        <span style={{ flex: 70, background: roles.bg }}>背景 70%</span>
        <span style={{ flex: 25, background: roles.main, color: roles.onMain }}>主役 25%</span>
        <span style={{ flex: 5, background: roles.accent }} />
      </div>
      <p className="meta">背景(ベース)を最も広く、主役の色を次に、アクセントはほんの少しだけ使います。</p>

      <h3 className="h3">読みやすさの確認(WCAG)</h3>
      <table className="table">
        <thead>
          <tr><th>組み合わせ</th><th>比率</th><th>判定</th></tr>
        </thead>
        <tbody>
          {checks.map(([name, fg, bg]) => {
            const r = contrast(fg, bg)
            const g = grade(r)
            return (
              <tr key={name}>
                <td>{name}</td>
                <td>{r.toFixed(1)} : 1</td>
                <td className={g.cls}>{g.text}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="meta">通常の文字は4.5:1以上が目安です。不足のときは、色を暗く(または明るく)調整してください。</p>

      <h3 className="h3">CSSで使う</h3>
      <pre className="code" tabIndex={0}>{css}</pre>
      <button type="button" className="btn btn-ghost" onClick={copy}>
        {copied ? 'コピーしました' : 'CSS変数をコピー'}
      </button>
    </div>
  )
}
