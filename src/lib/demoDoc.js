// デモ(iframe)とコピー用の「1ファイル版」で同じ文書を使う。見た目=コードになる。
export const BASE_CSS = `* { box-sizing: border-box; }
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

export function buildDoc(item) {
  const script = item.js ? `\n<script>\n${item.js}\n</script>` : ''
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${item.name}</title>
<style>
${BASE_CSS}

${item.css}
</style>
</head>
<body>
${item.html}${script}
</body>
</html>`
}
