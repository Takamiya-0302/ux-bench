import { useState } from 'react'
import { normalizeHex, readableOn } from '../lib/color.js'

export function ColorField({ label, value, onChange }) {
  const valid = normalizeHex(value)
  return (
    <div className="field">
      <label className="field-label" htmlFor={'c-' + label}>{label}</label>
      <div className="color-input">
        <input
          type="color"
          aria-label={label + 'を選ぶ'}
          value={valid || '#000000'}
          onChange={(e) => onChange(e.target.value)}
        />
        <input
          id={'c-' + label}
          className="input"
          value={value}
          spellCheck="false"
          aria-invalid={!valid}
          aria-describedby={!valid ? 'err-' + label : undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      {!valid && <p className="field-error" id={'err-' + label}>#2e5bff のように、6桁(または3桁)の16進数で入力してください。</p>}
    </div>
  )
}

export function Swatch({ hex }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {
      /* コピーできない環境では何もしない */
    }
  }
  return (
    <button type="button" className="swatch" style={{ background: hex, color: readableOn(hex) }} onClick={copy}>
      <span>{copied ? 'コピーしました' : hex}</span>
    </button>
  )
}
