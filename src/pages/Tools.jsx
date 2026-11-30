import { useState } from 'react'
import { ColorField, Swatch } from '../components/ColorField.jsx'
import { contrast, harmonies, normalizeHex, tints } from '../lib/color.js'

const TABS = [
  { id: 'palette', label: '配色' },
  { id: 'contrast', label: 'コントラスト' },
  { id: 'type', label: '文字サイズ' },
]

export default function Tools() {
  const [tab, setTab] = useState('palette')

  return (
    <div className="wrap page">
      <h1 className="h1">ツール</h1>
      <p className="lead">配色、コントラスト比、文字サイズの段階をブラウザ上で計算できます。</p>

      <div className="tabs" role="tablist" aria-label="ツールの種類">
        {TABS.map((t) => (
          <button
            key={t.id}
            id={'tab-' + t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={'panel-' + t.id}
            className={'tab' + (tab === t.id ? ' is-on' : '')}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={'panel-' + tab} aria-labelledby={'tab-' + tab} className="panel">
        {tab === 'palette' && <Palette />}
        {tab === 'contrast' && <Contrast />}
        {tab === 'type' && <TypeScale />}
      </div>
    </div>
  )
}

function Palette() {
  const [base, setBase] = useState('#2e5bff')
  const valid = normalizeHex(base)
  const sets = valid ? harmonies(valid) : []
  const scale = valid ? tints(valid) : []

  return (
    <>
      <ColorField label="基準の色" value={base} onChange={setBase} />
      {valid ? (
        <>
          <h2 className="h3">明るさの段階</h2>
          <div className="scale">{scale.map((c) => <Swatch key={c} hex={c} />)}</div>
          {sets.map((s) => (
            <section key={s.name} className="harmony">
              <h2 className="h3">{s.name}</h2>
              <p className="meta">{s.note}</p>
              <div className="scale">{s.colors.map((c, i) => <Swatch key={c + i} hex={c} />)}</div>
            </section>
          ))}
          <p className="meta">色をクリックすると、16進数のコードをコピーできます。</p>
        </>
      ) : (
        <p className="empty-line">色を入力すると、組み合わせが表示されます。</p>
      )}
    </>
  )
}

function Contrast() {
  const [fg, setFg] = useState('#4a4f6e')
  const [bg, setBg] = useState('#f1f2f6')
  const f = normalizeHex(fg)
  const b = normalizeHex(bg)
  const ratio = f && b ? contrast(f, b) : null
  const grade = (min) => (ratio >= min ? '合格' : '不合格')

  return (
    <>
      <div className="two">
        <ColorField label="文字色" value={fg} onChange={setFg} />
        <ColorField label="背景色" value={bg} onChange={setBg} />
      </div>
      {ratio ? (
        <>
          <div className="sample" style={{ color: f, background: b }}>
            <p className="sample-big">大きな文字(24px)</p>
            <p>通常の文字(16px)。読みやすさを確かめるサンプルです。</p>
          </div>
          <p className="ratio">{ratio.toFixed(2)} : 1</p>
          <table className="table">
            <thead>
              <tr><th>基準</th><th>必要な比</th><th>結果</th></tr>
            </thead>
            <tbody>
              {[
                ['AA 通常の文字', 4.5],
                ['AA 大きな文字', 3],
                ['AAA 通常の文字', 7],
                ['AAA 大きな文字', 4.5],
              ].map(([name, min]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{min} : 1</td>
                  <td className={ratio >= min ? 'pass' : 'fail'}>{grade(min)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" className="btn btn-ghost" onClick={() => { setFg(bg); setBg(fg) }}>
            文字色と背景色を入れ替える
          </button>
        </>
      ) : (
        <p className="empty-line">2つの色を正しく入力すると、結果が表示されます。</p>
      )}
    </>
  )
}

const RATIOS = [
  ['1.125 (長三度に近い、控えめ)', 1.125],
  ['1.2 (短三度)', 1.2],
  ['1.25 (長三度)', 1.25],
  ['1.333 (完全四度)', 1.333],
  ['1.5 (完全五度、大胆)', 1.5],
]
const STEPS = [3, 2, 1, 0, -1, -2]
const NAMES = { 3: '見出し大', 2: '見出し', 1: '小見出し', 0: '本文', '-1': '補足', '-2': '注釈' }

function TypeScale() {
  const [base, setBase] = useState(16)
  const [ratio, setRatio] = useState(1.25)

  const rows = STEPS.map((s) => ({ s, px: Math.round(base * Math.pow(ratio, s) * 10) / 10 }))
  const css = rows.map((r) => `--text-${r.s >= 0 ? r.s : 'm' + -r.s}: ${r.px}px;`).join('\n')

  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`:root {\n${css}\n}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch { /* 何もしない */ }
  }

  return (
    <>
      <div className="two">
        <div className="field">
          <label className="field-label" htmlFor="base">本文の基準サイズ: {base}px</label>
          <input id="base" type="range" min={12} max={22} value={base} onChange={(e) => setBase(Number(e.target.value))} />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="ratio">拡大の比率</label>
          <select id="ratio" className="input" value={ratio} onChange={(e) => setRatio(Number(e.target.value))}>
            {RATIOS.map(([l, v]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>

      <ul className="type-list">
        {rows.map((r) => (
          <li key={r.s}>
            <span className="type-name">{NAMES[r.s]}<small>{r.px}px</small></span>
            <span className="type-sample" style={{ fontSize: r.px }}>空気をつくる文字の大きさ</span>
          </li>
        ))}
      </ul>

      <pre className="code" tabIndex={0}>{`:root {\n${css}\n}`}</pre>
      <button type="button" className="btn btn-ghost" onClick={copy}>
        {copied ? 'コピーしました' : 'CSSをコピー'}
      </button>
    </>
  )
}
