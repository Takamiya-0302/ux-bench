import { useLayoutEffect, useRef, useState } from 'react'

const LINE_HEIGHT = 1.4

function Slider({ label, value, min, max, onChange, unit = 'px' }) {
  return (
    <label className="spec-slider">
      <span>{label}</span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <output>{value}{unit}</output>
    </label>
  )
}

// ヒーロー用: スライダーで値を変えると、ボタンに仕様の赤い注釈が付き、タップ領域を判定する
export default function SpecDemo() {
  const [radius, setRadius] = useState(12)
  const [padY, setPadY] = useState(10)
  const [padX, setPadX] = useState(20)
  const [size, setSize] = useState(16)
  const btnRef = useRef(null)
  const [box, setBox] = useState({ w: 0, h: 0 })

  useLayoutEffect(() => {
    const el = btnRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setBox({ w: Math.round(r.width), h: Math.round(r.height) })
  }, [radius, padY, padX, size])

  const ok = box.h >= 44
  const need = Math.max(0, 44 - box.h)

  return (
    <div className="spec">
      <div className="spec-stage" aria-label="ボタンの仕様プレビュー">
        <div className="spec-target">
          <span className="spec-dim spec-dim-w">{box.w}px</span>
          <span className="spec-dim spec-dim-h">{box.h}px</span>
          <button
            ref={btnRef}
            type="button"
            className="spec-btn"
            style={{
              borderRadius: radius,
              padding: `${padY}px ${padX}px`,
              fontSize: size,
              lineHeight: LINE_HEIGHT,
            }}
          >
            予約を確定する
            <span className="spec-pad" style={{ inset: 0, borderRadius: radius }} aria-hidden="true" />
            <span
              className="spec-content"
              style={{ inset: `${padY}px ${padX}px` }}
              aria-hidden="true"
            />
          </button>
        </div>
        <p className={'spec-verdict ' + (ok ? 'is-ok' : 'is-ng')} role="status">
          {ok
            ? `高さ${box.h}px。タップしやすい大きさです。`
            : `高さ${box.h}px。あと${need}px足すと、指で押しやすくなります。`}
        </p>
      </div>

      <div className="spec-controls">
        <Slider label="角丸" value={radius} min={0} max={28} onChange={setRadius} />
        <Slider label="上下の余白" value={padY} min={4} max={24} onChange={setPadY} />
        <Slider label="左右の余白" value={padX} min={8} max={40} onChange={setPadX} />
        <Slider label="文字サイズ" value={size} min={12} max={24} onChange={setSize} />
      </div>
    </div>
  )
}
