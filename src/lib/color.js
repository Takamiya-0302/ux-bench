export function normalizeHex(input) {
  let h = String(input).trim().replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  return /^[0-9a-fA-F]{6}$/.test(h) ? '#' + h.toLowerCase() : null
}

export function hexToRgb(hex) {
  const h = normalizeHex(hex)
  if (!h) return null
  const n = parseInt(h.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function rgbToHex([r, g, b]) {
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}

export function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  const d = max - min
  if (d) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0)
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
  }
  return [h, s * 100, l * 100]
}

export function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360
  s = Math.min(100, Math.max(0, s)) / 100
  l = Math.min(100, Math.max(0, l)) / 100
  const k = (n) => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return rgbToHex([f(0) * 255, f(8) * 255, f(4) * 255])
}

export function luminance(hex) {
  const rgb = hexToRgb(hex)
  if (!rgb) return 0
  const [r, g, b] = rgb.map((v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const la = luminance(a), lb = luminance(b)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}

export function readableOn(hex) {
  return contrast(hex, '#ffffff') >= contrast(hex, '#171a33') ? '#ffffff' : '#171a33'
}

export function harmonies(hex) {
  const rgb = hexToRgb(hex)
  if (!rgb) return []
  const [h, s, l] = rgbToHsl(rgb)
  const at = (d) => hslToHex(h + d, s, l)
  return [
    { name: '補色', note: '正反対の色。強い対比で目を引く', colors: [hex, at(180)] },
    { name: '類似色', note: '隣り合う色。落ち着いてまとまる', colors: [at(-30), hex, at(30)] },
    { name: 'トライアド', note: '3色を等間隔に。にぎやかで安定する', colors: [hex, at(120), at(240)] },
    { name: '分裂補色', note: '補色の両隣。対比は保ちつつ穏やか', colors: [hex, at(150), at(210)] },
  ]
}

export function tints(hex, steps = 9) {
  const rgb = hexToRgb(hex)
  if (!rgb) return []
  const [h, s] = rgbToHsl(rgb)
  return Array.from({ length: steps }, (_, i) => {
    const l = 96 - (i * (96 - 12)) / (steps - 1)
    return hslToHex(h, s, l)
  })
}

/* ---------- 配色提案(色彩の法則) ---------- */

export function hueName(h, s) {
  if (s < 10) return '無彩色(グレー)'
  if (h < 15 || h >= 345) return '赤'
  if (h < 40) return '橙'
  if (h < 65) return '黄'
  if (h < 90) return '黄緑'
  if (h < 165) return '緑'
  if (h < 195) return '青緑'
  if (h < 255) return '青'
  if (h < 285) return '青紫'
  if (h < 330) return '紫'
  return '赤紫(ピンク)'
}

const IMPRESSION = {
  '赤': '情熱・注意・緊急。目を引くが、使いすぎると圧迫感が出る',
  '橙': '親しみ・活気・食欲。元気で話しかけやすい印象',
  '黄': '明るさ・注意・楽しさ。背景に使うと文字が読みにくい',
  '黄緑': '新鮮・成長・やさしさ。軽やかで若々しい印象',
  '緑': '安心・自然・健康。目にやさしく、成功を表しやすい',
  '青緑': '清潔・落ち着き・知性。医療や環境の分野でよく使われる',
  '青': '信頼・誠実・冷静。Webサービスで最も使われる色',
  '青紫': '先進性・創造・神秘。テクノロジー系に向く',
  '紫': '上品・創造・個性。高級感や独自性を出しやすい',
  '赤紫(ピンク)': 'やわらかさ・華やかさ・親しみ。ターゲットを選ぶ色',
  '無彩色(グレー)': '中立・落ち着き。ほかの色を引き立てる土台に向く',
}

export function describeColor(hex) {
  const rgb = hexToRgb(hex)
  if (!rgb) return null
  const [h, s, l] = rgbToHsl(rgb)
  const name = hueName(h, s)
  const gray = s < 10
  const temp = gray ? '中性' : h < 70 || h >= 330 ? '暖色' : h >= 160 && h < 270 ? '寒色' : '中性'
  let tone = '標準的な'
  if (l >= 80) tone = '淡い(ペール)'
  else if (l <= 25) tone = '暗い(ダーク)'
  else if (s >= 70 && l > 35 && l < 70) tone = '鮮やかな(ビビッド)'
  else if (s <= 30) tone = 'くすんだ(ダル)'
  const onWhite = contrast(hex, '#ffffff')
  return {
    h, s, l, name, temp, tone, impression: IMPRESSION[name],
    onWhite, onBlack: contrast(hex, '#171a33'),
    label: onWhite >= 4.5 ? '白' : '濃い色',
  }
}

// 各ルールが返す main(主役の色)と accent(アクセント)を、UIの役割に当てはめる
export function schemes(hex) {
  const rgb = hexToRgb(hex)
  if (!rgb) return []
  const [h, s, l] = rgbToHsl(rgb)
  const at = (d) => hslToHex(h + d, s, l)
  const tintOf = (light) => hslToHex(h, s, light)
  const neutral = (sat, light) => hslToHex(h, sat, light)
  return [
    {
      id: 'complement', name: '補色',
      colors: [hex, at(180)], main: hex, accent: at(180),
      why: '色相環でちょうど反対にある2色。お互いを最も強く引き立てます。',
      use: 'ボタンや強調など、目立たせたい所を少しだけ。面積は主役7:補色3以下に。',
    },
    {
      id: 'analogous', name: '類似色',
      colors: [at(-30), hex, at(30)], main: hex, accent: at(30),
      why: '色相環で隣り合う色。似ているので、自然でまとまりが出ます。',
      use: '落ち着いた雰囲気に。単調になりやすいので、明るさに差をつけます。',
    },
    {
      id: 'triad', name: 'トライアド(三色配色)',
      colors: [hex, at(120), at(240)], main: hex, accent: at(120),
      why: '色相環を3等分した位置の3色。バランスを保ちつつ、にぎやかになります。',
      use: '1色を主役にし、残り2色は小さく使います。彩度を下げると上品です。',
    },
    {
      id: 'split', name: '分裂補色',
      colors: [hex, at(150), at(210)], main: hex, accent: at(150),
      why: '補色の両隣の2色を使う方法。補色の強い対比を、やわらげて使えます。',
      use: '補色を使いたいが強すぎるとき。迷ったときの安全な選択です。',
    },
    {
      id: 'tetrad', name: 'テトラード(四色配色)',
      colors: [hex, at(60), at(180), at(240)], main: hex, accent: at(60),
      why: '補色のペアを2組使う(長方形の配置)。色数が多く、表現が豊かになります。',
      use: '色が多いほど難しいため、1色を支配的にして、他は彩度か面積を抑えます。',
    },
    {
      id: 'square', name: 'スクエア(四角配色)',
      colors: [hex, at(90), at(180), at(270)], main: hex, accent: at(90),
      why: '色相環を4等分した4色。テトラードより均等で、活発な印象です。',
      use: 'カテゴリごとの色分けやグラフに向きます。UIの基調色には不向きです。',
    },
    {
      id: 'mono', name: 'モノクロマティック(同系色)',
      colors: [tintOf(92), tintOf(72), hex, tintOf(32), tintOf(18)],
      main: hex, accent: tintOf(32),
      why: '同じ色相で、明るさだけを変える方法。絶対に色がぶつからず、統一感が出ます。',
      use: 'シンプルで上品な画面に。強調は明るさの差でつけるため、コントラストの確認が大切です。',
    },
    {
      id: 'neutral', name: 'ニュートラル+アクセント',
      colors: [neutral(10, 97), neutral(10, 80), neutral(18, 16), hex],
      main: neutral(18, 16), accent: hex,
      why: '土台をほぼ無彩色にして、選んだ色を一点だけ効かせる方法。多くのWebサービスで使われます。',
      use: '文字と背景はグレー系、押してほしい所だけ選んだ色に。迷ったら、まずこれです。',
    },
  ]
}

// 選んだルールから、UIで使う役割ごとの色を作る
export function uiRoles(scheme, hex) {
  const rgb = hexToRgb(hex)
  const [h, s] = rgbToHsl(rgb)
  const bg = hslToHex(h, Math.min(s, 35), 96)
  const text = hslToHex(h, Math.min(s, 30), 12)
  const muted = hslToHex(h, Math.min(s, 15), 38)
  const border = hslToHex(h, Math.min(s, 20), 85)
  const { main, accent } = scheme
  return {
    bg, surface: '#ffffff', text, muted, border, main, accent,
    onMain: readableOn(main),
    onAccent: readableOn(accent),
  }
}
