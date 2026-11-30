import { useEffect, useMemo, useRef, useState } from 'react'
import { buildDoc } from '../lib/demoDoc.js'

// 動くデモと、HTML / CSS / JavaScript / 1ファイル のコード表示
// autoHeight: デモの中身の高さに合わせて枠を伸ばす(画面幅が狭いとき用)
export default function DemoWithCode({ item, height, codeOpen = false, lazy = true, autoHeight = false }) {
  const [tab, setTab] = useState('html')
  const [copied, setCopied] = useState(false)
  const [measured, setMeasured] = useState(0)
  const frame = useRef(null)
  const doc = useMemo(() => buildDoc(item), [item])
  const previewDoc = useMemo(() => (autoHeight ? buildDoc(item, { reportHeight: true }) : doc), [autoHeight, item, doc])

  useEffect(() => {
    if (!autoHeight) return undefined
    const onMessage = (e) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return
      const h = Number(e.data && e.data.uxbenchHeight)
      if (h > 0) setMeasured(h)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [autoHeight])

  const baseH = height || item.h
  const frameH = autoHeight ? Math.max(baseH, measured) : baseH

  const tabs = [
    { id: 'html', label: 'HTML', text: item.html },
    { id: 'css', label: 'CSS', text: item.css },
    ...(item.js ? [{ id: 'js', label: 'JavaScript', text: item.js }] : []),
    { id: 'all', label: '1ファイル', text: doc },
  ]
  const active = tabs.find((t) => t.id === tab) || tabs[0]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(active.text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* コピーできない環境では何もしない */
    }
  }

  return (
    <div className="part-demo">
      <iframe
        ref={frame}
        title={`${item.name}のデモ`}
        srcDoc={previewDoc}
        sandbox="allow-scripts allow-forms"
        loading={lazy ? 'lazy' : undefined}
        style={{ height: frameH }}
      />
      <details className="code-box" open={codeOpen || undefined}>
        <summary>コードを見る</summary>
        <div className="code-bar">
          <div role="tablist" aria-label="コードの種類" className="code-tabs">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active.id === t.id}
                className={'code-tab' + (active.id === t.id ? ' is-on' : '')}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button type="button" className="code-copy" onClick={copy}>
            {copied ? 'コピーしました' : 'コピー'}
          </button>
        </div>
        <pre className="code" tabIndex={0}><code>{active.text}</code></pre>
      </details>
    </div>
  )
}
