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
}
/* display を指定した要素でも、hidden 属性で確実に隠す */
[hidden] { display: none !important; }`

// 表示用だけに足す、中身の高さを親ページに伝えるスクリプト(コード表示には含めない)
const HEIGHT_REPORTER = `<script>
(function () {
  function send() {
    var bottom = 0;
    Array.prototype.forEach.call(document.body.children, function (el) {
      var s = getComputedStyle(el);
      if (s.position === 'fixed' || s.display === 'none' || el.tagName === 'SCRIPT') return;
      bottom = Math.max(bottom, el.getBoundingClientRect().bottom + window.scrollY);
    });
    parent.postMessage({ uxbenchHeight: Math.ceil(bottom + 16) }, '*');
  }
  var ro = new ResizeObserver(send);
  Array.prototype.forEach.call(document.body.children, function (el) { ro.observe(el); });
  window.addEventListener('load', send);
  setTimeout(send, 300);
})();
</script>`

export function buildDoc(item, { reportHeight = false } = {}) {
  const script = (item.js ? `\n<script>\n${item.js}\n</script>` : '') + (reportHeight ? '\n' + HEIGHT_REPORTER : '')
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
