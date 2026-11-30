import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PARTS_A } from '../uiPartsA.js'
import { PARTS_B } from '../uiPartsB.js'
import { PARTS_C } from '../uiPartsC.js'

const CATS = ['ボタン', '入力', 'ナビゲーション', 'ポップアップ', '表示', 'レイアウト']
// 種類ごとにまとめて並べる(同じ種類の中は、ファイルに書いた順)
const PARTS = [...PARTS_A, ...PARTS_B, ...PARTS_C]
  .map((p, i) => ({ p, i }))
  .sort((a, b) => CATS.indexOf(a.p.cat) - CATS.indexOf(b.p.cat) || a.i - b.i)
  .map(({ p }) => p)

// デモ(iframe)とコピー用の「1ファイル版」で同じ文書を使う。見た目=コードになる。
const BASE_CSS = `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 16px;
  font-family: system-ui, -apple-system, "Hiragino Sans", "Yu Gothic", "Noto Sans JP", sans-serif;
  color: #171a33;
  background: #f7f8fb;
  line-height: 1.6;
}`

function buildDoc(p) {
  const script = p.js ? `\n<script>\n${p.js}\n</script>` : ''
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.name}</title>
<style>
${BASE_CSS}

${p.css}
</style>
</head>
<body>
${p.html}${script}
</body>
</html>`
}

const GUIDE = [
  ['モーダル', '画面の中央', '暗くなる(操作できない)', '閉じるボタン・Esc・外側クリック', '文章、入力欄、ボタン'],
  ['確認ダイアログ', '画面の中央', '暗くなる(操作できない)', 'ボタンで答えるまで閉じない', '短い文章と2つのボタン'],
  ['ポップオーバー', 'ボタンのすぐ近く', 'そのまま(操作できる)', '外側クリック・Esc', '短い文章、小さな操作'],
  ['ツールチップ', '対象のすぐ上や下', 'そのまま', '離れると自動で消える', '一言の文字だけ'],
  ['トースト', '画面の端(下か上)', 'そのまま', '数秒で自動で消える', '結果の一文と「元に戻す」'],
  ['ドロワー', '画面の左か右', '暗くなる(並べる設計もある)', '閉じるボタン・外側クリック', '多めの内容、フォーム'],
  ['ボトムシート', '画面の下(スマホ向け)', '暗くなる', '引き下げる・外側クリック', '選択肢の一覧'],
  ['ドロップダウンメニュー', 'ボタンの下', 'そのまま', '選ぶと閉じる・外側クリック', '操作の一覧'],
  ['アラート(バナー)', 'ページの中', 'そのまま', '消えない(閉じるボタン付きもある)', '文章とリンク'],
]

// #/parts?q=カルーセル のように、URLで検索語を渡して開ける(出典ページなどからのリンク用)
export default function PartsPage() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  return <Parts key={q} initialQuery={q} />
}

function Parts({ initialQuery }) {
  const [cat, setCat] = useState('すべて')
  const [query, setQuery] = useState(initialQuery)

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    const inCat = PARTS.filter((p) => cat === 'すべて' || p.cat === cat)
    if (!q) return inCat
    // 名前が一致するもの → 名前・別名に含むもの → 説明文に含むもの、の順に並べる
    const score = (p) => {
      const name = p.name.toLowerCase()
      const alias = [p.en, ...p.alias].join(' ').toLowerCase()
      if (name === q || name.startsWith(q + '(')) return 4
      if (p.alias.some((a) => a.toLowerCase() === q)) return 3
      if (name.includes(q) || alias.includes(q)) return 2
      if ([p.desc, p.when].join(' ').toLowerCase().includes(q)) return 1
      return 0
    }
    return inCat
      .map((p, i) => ({ p, i, s: score(p) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.i - b.i)
      .map((x) => x.p)
  }, [cat, query])

  return (
    <div className="wrap page">
      <h1 className="h1">UI部品辞典</h1>
      <p className="lead">
        ボタン、モーダル、ポップオーバーなど、{PARTS.length}種類の部品を実際に動かして確かめられます。
        「ポップアップ」「プルダウン」のような呼び名でも検索できます。
      </p>

      <details className="guide" open>
        <summary>まぎらわしい「ポップアップ」の見分け方</summary>
        <p>
          日本語の「ポップアップ」は、モーダル・ポップオーバー・ツールチップ・トーストなどをまとめた呼び名です。
          設計書やチームの会話では、下の表の名前で呼ぶと、お互いに同じものを思い浮かべられます。
        </p>
        <div className="table-scroll">
          <table className="table">
            <thead>
              <tr>
                <th>名前</th><th>出る場所</th><th>後ろの画面</th><th>閉じ方</th><th>置けるもの</th>
              </tr>
            </thead>
            <tbody>
              {GUIDE.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c) => <td key={c}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <div className="filters">
        <input
          className="input"
          type="search"
          placeholder="名前で探す(例: ポップアップ、プルダウン、FAB)"
          aria-label="部品の名前で探す"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="chips" role="group" aria-label="種類">
          {['すべて', ...CATS].map((c) => (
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

      <p className="count" role="status">{items.length}件の部品</p>

      {items.length === 0 ? (
        <div className="empty">
          <h2 className="h3">見つかりませんでした</h2>
          <p>別の呼び名(例: 「ダイアログ」「トグル」「タグ」)でも探してみてください。</p>
          <button type="button" className="btn" onClick={() => { setQuery(''); setCat('すべて') }}>
            条件をリセット
          </button>
        </div>
      ) : (
        <ul className="part-list">
          {items.map((p) => <Part key={p.id} part={p} />)}
        </ul>
      )}
    </div>
  )
}

function Part({ part: p }) {
  const [tab, setTab] = useState('html')
  const [copied, setCopied] = useState(false)
  const doc = useMemo(() => buildDoc(p), [p])

  const tabs = [
    { id: 'html', label: 'HTML', text: p.html },
    { id: 'css', label: 'CSS', text: p.css },
    ...(p.js ? [{ id: 'js', label: 'JavaScript', text: p.js }] : []),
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
    <li className="part">
      <div className="part-info">
        <p className="tag">{p.cat}</p>
        <h2 className="h2">{p.name}</h2>
        <p className="part-en">{p.en}</p>
        <p>{p.desc}</p>
        <p className="part-when"><strong>使いどころ</strong>{p.when}</p>
        <ul className="alias" aria-label="ほかの呼び名">
          {p.alias.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </div>

      <div className="part-demo">
        <iframe
          title={`${p.name}のデモ`}
          srcDoc={doc}
          sandbox="allow-scripts"
          loading="lazy"
          style={{ height: p.h }}
        />
        <details className="code-box">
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
    </li>
  )
}
