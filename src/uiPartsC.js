// UI部品辞典のデータ(追加分: ボタン・入力・ナビ・ポップアップ・表示・レイアウト)

export const PARTS_C = [
  /* ---------------- ボタン ---------------- */
  {
    id: 'split-button',
    cat: 'ボタン',
    name: 'スプリットボタン',
    en: 'Split button',
    alias: ['分割ボタン', 'ドロップダウン付きボタン', 'メニュー付きボタン'],
    desc: 'よく使う操作のボタンと、ほかの選択肢を開く▾ボタンが、1つにつながった部品。',
    when: 'いちばん多い操作はワンクリックで、ほかのやり方も選べるようにしたいとき(「保存」と「下書き保存」など)。',
    h: 230,
    html: `<div class="demo">
  <div class="split">
    <button type="button" class="main" id="main">保存する</button>
    <button type="button" class="more" id="more" aria-label="ほかの保存方法" aria-haspopup="menu" aria-expanded="false" aria-controls="menu">▾</button>
    <ul id="menu" role="menu" hidden>
      <li role="none"><button role="menuitem" type="button">下書きとして保存</button></li>
      <li role="none"><button role="menuitem" type="button">コピーを保存</button></li>
    </ul>
  </div>
  <p class="msg" role="status"></p>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 12px; }
.split { position: relative; display: inline-flex; }
.split > button {
  min-height: 44px; border: 0;
  background: #2e5bff; color: #fff;
  font: inherit; font-weight: 700; cursor: pointer;
}
.split > button:hover { background: #2449cc; }
.split > button:focus-visible { outline: 3px solid #171a33; outline-offset: 2px; }
.main { padding: 0 18px; border-radius: 10px 0 0 10px; }
.more { width: 40px; border-radius: 0 10px 10px 0; border-left: 1px solid rgba(255, 255, 255, 0.45) !important; }
#menu {
  position: absolute; top: calc(100% + 6px); right: 0; z-index: 1;
  min-width: 180px; margin: 0; padding: 6px; list-style: none;
  background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px;
  box-shadow: 0 10px 24px rgba(23, 26, 51, 0.18);
}
#menu button {
  display: block; width: 100%; min-height: 40px; padding: 0 12px;
  border: 0; border-radius: 8px; background: none; color: #171a33;
  text-align: left; font: inherit; cursor: pointer;
}
#menu button:hover, #menu button:focus-visible { background: #eef0f6; outline: none; }
.msg { margin: 0; min-height: 1.6em; font-size: 14px; font-weight: 700; color: #0b7a5a; }`,
    js: `const more = document.getElementById('more');
const menu = document.getElementById('menu');
const msg = document.querySelector('.msg');
function setOpen(open) {
  more.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
  if (open) menu.querySelector('button').focus();
}
document.getElementById('main').addEventListener('click', () => {
  msg.textContent = '保存しました';
});
more.addEventListener('click', (e) => { e.stopPropagation(); setOpen(menu.hidden); });
menu.querySelectorAll('button').forEach((item) => {
  item.addEventListener('click', () => {
    msg.textContent = item.textContent + 'しました';
    setOpen(false);
    more.focus();
  });
});
document.addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setOpen(false); more.focus(); } });`,
  },
  {
    id: 'toggle-button',
    cat: 'ボタン',
    name: 'トグルボタン',
    en: 'Toggle button',
    alias: ['フォローボタン', 'いいねボタン', 'オンオフボタン', '押しっぱなしボタン'],
    desc: '押すたびに「オン」と「オフ」が入れ替わり、押された状態を見た目で保つボタン。',
    when: 'フォロー・お気に入りなど、状態を切り替える操作に。いまの状態がどちらか、文字でも分かるようにします。',
    h: 160,
    html: `<div class="demo">
  <button type="button" class="follow" aria-pressed="false">フォローする</button>
  <p class="count"><span id="n">128</span>人がフォロー中</p>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 10px; }
.follow {
  min-width: 150px; min-height: 44px; padding: 0 20px;
  border: 2px solid #2e5bff; border-radius: 999px;
  background: #fff; color: #2e5bff;
  font: inherit; font-weight: 700; cursor: pointer;
}
.follow:hover { background: #eaf0ff; }
.follow[aria-pressed="true"] { background: #2e5bff; color: #fff; }
.follow[aria-pressed="true"]::before { content: "✓ "; }
.follow:active { transform: scale(0.97); }
.follow:focus-visible { outline: 3px solid #171a33; outline-offset: 3px; }
.count { margin: 0; font-size: 14px; color: #4a4f6e; }`,
    js: `const btn = document.querySelector('.follow');
const n = document.getElementById('n');
btn.addEventListener('click', () => {
  const on = btn.getAttribute('aria-pressed') === 'true';
  btn.setAttribute('aria-pressed', String(!on));
  btn.textContent = on ? 'フォローする' : 'フォロー中';
  n.textContent = Number(n.textContent) + (on ? -1 : 1);
});`,
  },
  {
    id: 'back-to-top',
    cat: 'ボタン',
    name: 'ページトップボタン',
    en: 'Back to top button',
    alias: ['トップへ戻る', 'ページの先頭へ', 'スクロールトップ', '上に戻るボタン'],
    desc: '長いページで、一番上まで一気に戻るボタン。少しスクロールすると現れる。',
    when: '縦に長いページに。中身(コンテンツ)を隠さない画面の隅に置きます。デモの枠の中をスクロールしてみてください。',
    h: 260,
    html: `<article class="article">
  <h2>長い記事のサンプル</h2>
  <p>下へスクロールすると、右下に「上へ戻る」ボタンが現れます。</p>
  <p>段落 1。ページが長いと、上のメニューまで戻るのが大変です。</p>
  <p>段落 2。ボタンがあれば、1回で先頭に戻れます。</p>
  <p>段落 3。最初から出しておくと邪魔なので、少し読み進めてから表示します。</p>
  <p>段落 4。押したら、なめらかに上へスクロールします。</p>
  <p>段落 5。動きを減らす設定の人には、すぐに移動します。</p>
  <p>段落 6。ここが記事の終わりです。</p>
</article>
<button type="button" class="to-top" aria-label="ページの先頭へ戻る" hidden>↑</button>`,
    css: `body { place-items: start center; }
.article { max-width: 340px; }
.article h2 { margin: 0 0 8px; font-size: 18px; }
.article p { margin: 0 0 48px; color: #4a4f6e; }
.to-top {
  position: fixed; right: 16px; bottom: 16px;
  width: 48px; height: 48px; border: 0; border-radius: 50%;
  background: #171a33; color: #fff; font-size: 20px; font-weight: 700;
  box-shadow: 0 6px 16px rgba(23, 26, 51, 0.3); cursor: pointer;
}
.to-top:focus-visible { outline: 3px solid #2e5bff; outline-offset: 3px; }`,
    js: `const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  toTop.hidden = window.scrollY < 120;
});
toTop.addEventListener('click', () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
});`,
  },

  /* ---------------- 入力 ---------------- */
  {
    id: 'textarea',
    cat: '入力',
    name: 'テキストエリア',
    en: 'Textarea',
    alias: ['複数行入力', 'コメント欄', '本文入力欄', '文字数カウンター'],
    desc: '何行にもわたる文章を入力する欄。文字数の上限があるときはカウンターを添える。',
    when: 'お問い合わせ内容やコメントなど、長めの文章に。上限に近づいたら色で知らせます。',
    h: 240,
    html: `<div class="field">
  <label for="body">お問い合わせ内容</label>
  <textarea id="body" rows="4" maxlength="200" aria-describedby="count"></textarea>
  <p id="count" class="help" aria-live="polite">0 / 200文字</p>
</div>`,
    css: `.field { width: 300px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
textarea {
  padding: 10px 14px; border: 1.5px solid #b9bdd0; border-radius: 10px;
  font: inherit; resize: vertical; background: #fff;
}
textarea:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }
.help { margin: 0; font-size: 13px; color: #4a4f6e; text-align: right; }
.help.near { color: #8a6200; font-weight: 700; }
.help.full { color: #c4221b; font-weight: 700; }`,
    js: `const body = document.getElementById('body');
const count = document.getElementById('count');
const max = Number(body.getAttribute('maxlength'));
body.addEventListener('input', () => {
  const len = body.value.length;
  count.textContent = len + ' / ' + max + '文字' + (len >= max ? '(上限です)' : '');
  count.classList.toggle('near', len >= max * 0.9 && len < max);
  count.classList.toggle('full', len >= max);
});`,
  },
  {
    id: 'password',
    cat: '入力',
    name: 'パスワード入力',
    en: 'Password field',
    alias: ['パスワード欄', 'パスワード表示切替', '目のアイコン', 'パスワード強度'],
    desc: '入力中の文字を伏せ字にする欄。表示切替と、満たすべき条件を一緒に出す。',
    when: '新しいパスワードを決める画面に。条件は入力する前から見せ、満たしたものに印を付けます。',
    h: 280,
    html: `<div class="field">
  <label for="pw">パスワード</label>
  <div class="pw">
    <input id="pw" type="password" autocomplete="new-password" aria-describedby="rules">
    <button type="button" id="show" aria-pressed="false">表示</button>
  </div>
  <ul id="rules" class="rules">
    <li data-rule="len">8文字以上</li>
    <li data-rule="alpha">英字を含む</li>
    <li data-rule="num">数字を含む</li>
  </ul>
</div>`,
    css: `.field { width: 300px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
.pw { display: flex; border: 1.5px solid #b9bdd0; border-radius: 10px; background: #fff; overflow: hidden; }
.pw:focus-within { outline: 3px solid #2e5bff; outline-offset: 1px; }
.pw input { flex: 1; min-width: 0; min-height: 48px; padding: 0 14px; border: 0; font: inherit; outline: none; }
.pw button { min-width: 64px; border: 0; border-left: 1.5px solid #d5d8e3; background: #f3f4f8; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }
.rules { list-style: none; margin: 4px 0 0; padding: 0; display: grid; gap: 4px; font-size: 14px; color: #4a4f6e; }
.rules li::before { content: "○ "; }
.rules li.ok { color: #0b7a5a; font-weight: 700; }
.rules li.ok::before { content: "✓ "; }`,
    js: `const pw = document.getElementById('pw');
const show = document.getElementById('show');
const checks = {
  len: (v) => v.length >= 8,
  alpha: (v) => /[A-Za-z]/.test(v),
  num: (v) => /[0-9]/.test(v),
};
pw.addEventListener('input', () => {
  document.querySelectorAll('.rules li').forEach((li) => {
    li.classList.toggle('ok', checks[li.dataset.rule](pw.value));
  });
});
show.addEventListener('click', () => {
  const visible = pw.type === 'text';
  pw.type = visible ? 'password' : 'text';
  show.textContent = visible ? '表示' : '隠す';
  show.setAttribute('aria-pressed', String(!visible));
});`,
  },
  {
    id: 'date-input',
    cat: '入力',
    name: '日付入力',
    en: 'Date picker',
    alias: ['デートピッカー', 'カレンダー入力', '日付選択', '日付ピッカー'],
    desc: '押すとカレンダーが開き、日付を選べる入力欄。',
    when: '予約日や生年月日など。ブラウザ標準の部品を使うと、スマホでも使い慣れた選び方になります。選んだ日付は曜日付きで確かめられるようにします。',
    h: 190,
    html: `<div class="field">
  <label for="d">宿泊日</label>
  <input id="d" type="date">
  <p class="help" id="out" role="status">日付を選んでください</p>
</div>`,
    css: `.field { width: 260px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
input {
  min-height: 48px; padding: 0 12px;
  border: 1.5px solid #b9bdd0; border-radius: 10px; font: inherit; background: #fff;
}
input:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }
.help { margin: 0; font-size: 14px; color: #4a4f6e; }`,
    js: `const d = document.getElementById('d');
const out = document.getElementById('out');
d.addEventListener('change', () => {
  if (!d.value) { out.textContent = '日付を選んでください'; return; }
  const date = new Date(d.value + 'T00:00:00');
  out.textContent = date.toLocaleDateString('ja-JP', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'short',
  }) + ' に宿泊';
});`,
  },
  {
    id: 'file-upload',
    cat: '入力',
    name: 'ファイルアップロード',
    en: 'File upload / Dropzone',
    alias: ['ドロップゾーン', 'ドラッグ&ドロップ', 'ファイル選択', '添付ファイル', 'アップローダー'],
    desc: 'ファイルを選ぶボタンと、ドラッグして置ける場所がセットになった部品。',
    when: '画像や書類を添付するとき。ドラッグできない人のために、必ず「ファイルを選ぶ」ボタンも用意します。',
    h: 260,
    html: `<div class="up">
  <div class="drop" id="drop">
    <p><strong>ここにファイルをドラッグ</strong><br>または</p>
    <input type="file" id="file" class="sr" multiple>
    <label class="btn" for="file">ファイルを選ぶ</label>
  </div>
  <ul id="list" aria-live="polite"></ul>
</div>`,
    css: `.up { width: 300px; }
.drop {
  display: grid; justify-items: center; gap: 8px; padding: 20px;
  border: 2px dashed #b9bdd0; border-radius: 14px; background: #fff; text-align: center;
}
.drop.is-over { border-color: #2e5bff; background: #eaf0ff; }
.drop p { margin: 0; font-size: 14px; color: #4a4f6e; }
.btn {
  display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px;
  border-radius: 10px; background: #2e5bff; color: #fff; font-weight: 700; cursor: pointer;
}
.sr { position: absolute; width: 1px; height: 1px; opacity: 0; }
.sr:focus-visible + .btn { outline: 3px solid #171a33; outline-offset: 3px; }
#list { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 4px; font-size: 13px; }
#list li { padding: 6px 10px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 8px; }`,
    js: `const drop = document.getElementById('drop');
const file = document.getElementById('file');
const list = document.getElementById('list');
function show(files) {
  list.innerHTML = '';
  [...files].forEach((f) => {
    const li = document.createElement('li');
    li.textContent = f.name + '(' + Math.max(1, Math.round(f.size / 1024)) + 'KB)';
    list.appendChild(li);
  });
}
file.addEventListener('change', () => show(file.files));
['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => {
  e.preventDefault();
  drop.classList.add('is-over');
}));
['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('is-over')));
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  show(e.dataTransfer.files);
});`,
  },
  {
    id: 'number-stepper',
    cat: '入力',
    name: '数量ステッパー',
    en: 'Number stepper / Quantity input',
    alias: ['スピンボタン', '数量選択', 'カウンター', 'プラスマイナスボタン', 'インクリメント'],
    desc: '「−」「＋」ボタンで数を1つずつ増減する入力欄。',
    when: 'カートの数量など、小さな数を選ぶとき。上限・下限に達したら、ボタンを押せなくして知らせます。',
    h: 180,
    html: `<div class="field">
  <span class="lbl" id="qlabel">数量</span>
  <div class="qty" role="group" aria-labelledby="qlabel">
    <button type="button" id="minus" aria-label="1つ減らす">−</button>
    <input id="q" type="number" min="1" max="10" value="1" inputmode="numeric" aria-labelledby="qlabel">
    <button type="button" id="plus" aria-label="1つ増やす">＋</button>
  </div>
  <p class="help">1〜10個まで選べます</p>
</div>`,
    css: `.field { display: grid; gap: 6px; justify-items: start; }
.lbl { font-weight: 700; font-size: 14px; }
.qty { display: inline-flex; border: 1.5px solid #b9bdd0; border-radius: 10px; overflow: hidden; background: #fff; }
.qty button { width: 48px; min-height: 48px; border: 0; background: #f3f4f8; font-size: 20px; cursor: pointer; }
.qty button:disabled { color: #b9bdd0; cursor: not-allowed; }
.qty button:focus-visible { outline: 3px solid #2e5bff; outline-offset: -3px; }
.qty input {
  width: 64px; border: 0; border-left: 1.5px solid #d5d8e3; border-right: 1.5px solid #d5d8e3;
  text-align: center; font: inherit; font-weight: 700; -moz-appearance: textfield;
}
.qty input::-webkit-inner-spin-button { -webkit-appearance: none; }
.help { margin: 0; font-size: 13px; color: #4a4f6e; }`,
    js: `const q = document.getElementById('q');
const minus = document.getElementById('minus');
const plus = document.getElementById('plus');
const min = Number(q.min), max = Number(q.max);
function set(v) {
  const n = Math.min(max, Math.max(min, Number(v) || min));
  q.value = n;
  minus.disabled = n <= min;
  plus.disabled = n >= max;
}
minus.addEventListener('click', () => set(Number(q.value) - 1));
plus.addEventListener('click', () => set(Number(q.value) + 1));
q.addEventListener('change', () => set(q.value));
set(q.value);`,
  },
  {
    id: 'rating',
    cat: '入力',
    name: '星評価',
    en: 'Star rating',
    alias: ['レーティング', 'レビュー', '5段階評価', 'スター', '評価ボタン'],
    desc: '星の数で評価を選ぶ部品。',
    when: 'レビューや満足度の入力に。星の意味(「とても良い」など)を言葉でも表示すると、迷わず選べます。',
    h: 170,
    html: `<div class="demo">
  <div class="stars" role="radiogroup" aria-label="評価">
    <button type="button" role="radio" aria-checked="false" aria-label="1(悪い)">★</button>
    <button type="button" role="radio" aria-checked="false" aria-label="2(いまひとつ)">★</button>
    <button type="button" role="radio" aria-checked="false" aria-label="3(ふつう)">★</button>
    <button type="button" role="radio" aria-checked="false" aria-label="4(良い)">★</button>
    <button type="button" role="radio" aria-checked="false" aria-label="5(とても良い)">★</button>
  </div>
  <p id="r" role="status">まだ評価していません</p>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 8px; }
.stars { display: flex; }
.stars button {
  width: 44px; height: 44px; border: 0; background: none;
  font-size: 30px; line-height: 1; color: #d5d8e3; cursor: pointer;
}
.stars button.on { color: #f2a705; }
.stars button:focus-visible { outline: 3px solid #2e5bff; outline-offset: -2px; border-radius: 8px; }
#r { margin: 0; font-size: 14px; font-weight: 700; color: #4a4f6e; }`,
    js: `const stars = [...document.querySelectorAll('.stars button')];
const r = document.getElementById('r');
let value = 0;
function paint(n) { stars.forEach((s, i) => s.classList.toggle('on', i < n)); }
stars.forEach((s, i) => {
  s.addEventListener('mouseenter', () => paint(i + 1));
  s.addEventListener('click', () => {
    value = i + 1;
    stars.forEach((x, j) => x.setAttribute('aria-checked', String(j === i)));
    r.textContent = '評価: ' + s.getAttribute('aria-label');
    paint(value);
  });
});
document.querySelector('.stars').addEventListener('mouseleave', () => paint(value));`,
  },
  {
    id: 'autocomplete',
    cat: '入力',
    name: 'オートコンプリート',
    en: 'Autocomplete / Combobox',
    alias: ['サジェスト', '入力補完', '予測入力', '候補表示', 'コンボボックス'],
    desc: '入力した文字に合う候補を、入力欄の下に一覧で出す部品。',
    when: '駅名や住所など、正しい表記で入力してほしいとき。矢印キーで候補を選び、Enterで決定できるようにします。',
    h: 300,
    html: `<div class="ac">
  <label for="st">出発駅</label>
  <input id="st" type="text" role="combobox" aria-autocomplete="list"
    aria-expanded="false" aria-controls="list" autocomplete="off" placeholder="例: しんじゅく → 新宿">
  <ul id="list" role="listbox" aria-label="駅の候補" hidden></ul>
</div>`,
    css: `body { place-items: start center; padding-top: 24px; }
.ac { position: relative; width: 280px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
input {
  min-height: 48px; padding: 0 14px;
  border: 1.5px solid #b9bdd0; border-radius: 10px; font: inherit; background: #fff;
}
input:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }
#list {
  position: absolute; top: 100%; left: 0; right: 0; margin: 4px 0 0; padding: 4px; list-style: none;
  background: #fff; border: 1.5px solid #d5d8e3; border-radius: 10px;
  box-shadow: 0 10px 24px rgba(23, 26, 51, 0.15);
}
#list li { padding: 8px 12px; border-radius: 6px; cursor: pointer; }
#list li[aria-selected="true"], #list li:hover { background: #eaf0ff; }
#list .none { color: #4a4f6e; cursor: default; background: none; }`,
    js: `const STATIONS = [
  ['札幌', 'さっぽろ'], ['新札幌', 'しんさっぽろ'], ['小樽', 'おたる'], ['旭川', 'あさひかわ'],
  ['函館', 'はこだて'], ['仙台', 'せんだい'], ['東京', 'とうきょう'], ['新宿', 'しんじゅく'],
  ['渋谷', 'しぶや'], ['横浜', 'よこはま'], ['名古屋', 'なごや'], ['京都', 'きょうと'],
  ['新大阪', 'しんおおさか'], ['博多', 'はかた'],
];
const input = document.getElementById('st');
const list = document.getElementById('list');
let items = [];
let active = -1;
function close() {
  list.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
  active = -1;
}
function render() {
  const q = input.value.trim();
  if (!q) { close(); return; }
  items = STATIONS.filter(([name, kana]) => name.includes(q) || kana.startsWith(q));
  list.innerHTML = '';
  if (items.length === 0) {
    list.innerHTML = '<li class="none">見つかりません。ひらがなでも探せます</li>';
  }
  items.forEach(([name], i) => {
    const li = document.createElement('li');
    li.id = 'opt' + i;
    li.setAttribute('role', 'option');
    li.textContent = name;
    li.addEventListener('mousedown', (e) => { e.preventDefault(); choose(i); });
    list.appendChild(li);
  });
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  active = -1;
}
function highlight(i) {
  active = i;
  [...list.querySelectorAll('[role=option]')].forEach((li, j) => li.setAttribute('aria-selected', String(j === i)));
  input.setAttribute('aria-activedescendant', 'opt' + i);
}
function choose(i) { input.value = items[i][0]; close(); }
input.addEventListener('input', render);
input.addEventListener('keydown', (e) => {
  if (list.hidden || items.length === 0) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); highlight((active + 1) % items.length); }
  if (e.key === 'ArrowUp') { e.preventDefault(); highlight((active - 1 + items.length) % items.length); }
  if (e.key === 'Enter' && active >= 0) { e.preventDefault(); choose(active); }
  if (e.key === 'Escape') close();
});
input.addEventListener('blur', close);`,
  },

  /* ---------------- ナビゲーション ---------------- */
  {
    id: 'bottom-nav',
    cat: 'ナビゲーション',
    name: 'ボトムナビゲーション',
    en: 'Bottom navigation / Tab bar',
    alias: ['タブバー', 'ボトムタブ', '下部メニュー', 'フッターナビ(アプリ)'],
    desc: 'スマホ画面の下端に、主要な行き先を3〜5個並べたナビゲーション。',
    when: 'スマホアプリやスマホ向けサイトで、よく行き来する画面が決まっているとき。アイコンには必ず文字を添えます。',
    h: 280,
    html: `<div class="phone">
  <div class="screen" id="screen" role="status">ホーム</div>
  <nav class="bnav" aria-label="メイン">
    <button type="button" aria-current="page">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/></svg>ホーム
    </button>
    <button type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>さがす
    </button>
    <button type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>お気に入り
    </button>
    <button type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>マイページ
    </button>
  </nav>
</div>`,
    css: `.phone {
  width: 260px; height: 240px; display: flex; flex-direction: column;
  border: 1.5px solid #d5d8e3; border-radius: 22px; overflow: hidden; background: #fff;
}
.screen { flex: 1; display: grid; place-items: center; font-weight: 700; font-size: 18px; }
.bnav { display: flex; border-top: 1.5px solid #e6e8f0; }
.bnav button {
  flex: 1; min-height: 56px; display: grid; justify-items: center; align-content: center; gap: 2px;
  border: 0; background: none; color: #6b7090; font: inherit; font-size: 11px; cursor: pointer;
}
.bnav svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; }
.bnav button[aria-current="page"] { color: #2e5bff; font-weight: 700; }
.bnav button[aria-current="page"] svg { stroke-width: 2.6; }
.bnav button:focus-visible { outline: 3px solid #2e5bff; outline-offset: -3px; }`,
    js: `const tabs = document.querySelectorAll('.bnav button');
const screen = document.getElementById('screen');
tabs.forEach((t) => {
  t.addEventListener('click', () => {
    tabs.forEach((x) => x.removeAttribute('aria-current'));
    t.setAttribute('aria-current', 'page');
    screen.textContent = t.textContent.trim();
  });
});`,
  },
  {
    id: 'sidebar',
    cat: 'ナビゲーション',
    name: 'サイドバー',
    en: 'Sidebar / Side navigation',
    alias: ['サイドナビ', 'サイドメニュー', '左メニュー', '管理画面メニュー', 'ナビゲーションレール'],
    desc: '画面の横に縦に並べた、常に表示しておくメニュー。たたんでアイコンだけにもできる。',
    when: '管理画面など、項目が多く、何度も行き来するアプリに。たたんだときは、アイコンの意味をツールチップや文字で補います。',
    h: 280,
    html: `<div class="layout">
  <nav class="side" aria-label="管理メニュー">
    <button type="button" class="collapse" aria-expanded="true" aria-label="メニューをたたむ">≡</button>
    <ul>
      <li><a href="#" aria-current="page"><span class="ic" aria-hidden="true">▦</span><span class="tx">ダッシュボード</span></a></li>
      <li><a href="#"><span class="ic" aria-hidden="true">✉</span><span class="tx">メッセージ</span></a></li>
      <li><a href="#"><span class="ic" aria-hidden="true">☰</span><span class="tx">注文</span></a></li>
      <li><a href="#"><span class="ic" aria-hidden="true">⚙</span><span class="tx">設定</span></a></li>
    </ul>
  </nav>
  <main class="content" id="content">ダッシュボード</main>
</div>`,
    css: `body { padding: 0; }
.layout { display: flex; width: 100%; height: 100vh; }
.side { width: 180px; padding: 8px; background: #171a33; color: #fff; transition: width 0.15s; }
.side.narrow { width: 60px; }
.side.narrow .tx { display: none; }
.collapse { width: 44px; height: 44px; border: 0; border-radius: 8px; background: none; color: #fff; font-size: 20px; cursor: pointer; }
.side ul { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 2px; }
.side a {
  display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 12px;
  border-radius: 8px; color: #c9cdea; text-decoration: none; white-space: nowrap;
}
.side a:hover { background: rgba(255, 255, 255, 0.08); }
.side a[aria-current="page"] { background: #2e5bff; color: #fff; font-weight: 700; }
.side :focus-visible { outline: 3px solid #ffd84a; outline-offset: -3px; }
.ic { width: 20px; text-align: center; }
.content { flex: 1; display: grid; place-items: center; font-weight: 700; font-size: 18px; }
@media (prefers-reduced-motion: reduce) { .side { transition: none; } }`,
    js: `const side = document.querySelector('.side');
const btn = document.querySelector('.collapse');
const content = document.getElementById('content');
btn.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') === 'true';
  side.classList.toggle('narrow', open);
  btn.setAttribute('aria-expanded', String(!open));
  btn.setAttribute('aria-label', open ? 'メニューを広げる' : 'メニューをたたむ');
});
side.querySelectorAll('a').forEach((a) => {
  a.setAttribute('title', a.querySelector('.tx').textContent);
  a.addEventListener('click', (e) => {
    e.preventDefault();
    side.querySelectorAll('a').forEach((x) => x.removeAttribute('aria-current'));
    a.setAttribute('aria-current', 'page');
    content.textContent = a.querySelector('.tx').textContent;
  });
});`,
  },
  {
    id: 'load-more',
    cat: 'ナビゲーション',
    name: 'もっと見るボタン',
    en: 'Load more button',
    alias: ['もっと見る', 'さらに表示', '追加読み込み', '続きを読み込む', '無限スクロール'],
    desc: '一覧の最後に置き、押すと続きを追加で表示するボタン。',
    when: 'ページを切り替えずに一覧を読み進めたいとき。残りの件数と、全部表示し終わったことを伝えます。',
    h: 330,
    html: `<div class="box">
  <ul id="items"></ul>
  <button type="button" class="btn-outline" id="more"></button>
  <p id="end" class="end" role="status"></p>
</div>`,
    css: `body { place-items: start center; }
.box { width: 280px; display: grid; gap: 10px; }
#items { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
#items li { padding: 8px 12px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 8px; font-size: 14px; }
.btn-outline {
  min-height: 44px; border: 2px solid #171a33; border-radius: 10px;
  background: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
.btn-outline:disabled { opacity: 0.6; cursor: progress; }
.end { margin: 0; font-size: 13px; color: #4a4f6e; text-align: center; }`,
    js: `const TOTAL = 10;
const STEP = 3;
const items = document.getElementById('items');
const more = document.getElementById('more');
const end = document.getElementById('end');
let shown = 0;
function add() {
  const next = Math.min(TOTAL, shown + STEP);
  for (let i = shown + 1; i <= next; i++) {
    const li = document.createElement('li');
    li.textContent = 'お知らせ ' + i;
    items.appendChild(li);
  }
  shown = next;
  const rest = TOTAL - shown;
  more.hidden = rest === 0;
  more.textContent = 'もっと見る(残り' + rest + '件)';
  end.textContent = rest === 0 ? 'すべて表示しました(' + TOTAL + '件)' : '';
}
more.addEventListener('click', () => {
  more.disabled = true;
  more.textContent = '読み込み中…';
  setTimeout(() => { more.disabled = false; add(); }, 500);
});
add();`,
  },

  /* ---------------- ポップアップ ---------------- */
  {
    id: 'cookie-banner',
    cat: 'ポップアップ',
    name: 'Cookie同意バナー',
    en: 'Cookie consent banner',
    alias: ['クッキーバナー', '同意バナー', 'Cookieポップアップ', 'プライバシーバナー', 'CMP'],
    desc: '画面の下などに出て、Cookieの利用に同意するかを聞くバナー。',
    when: '計測や広告のCookieを使うサイトに。「すべて許可」と同じ画面に断る選択肢も置き、断る方だけ読みにくい色にするなど、選択を誘導する作り(ダークパターン)は避けます。',
    h: 280,
    html: `<p class="page">ページの本文です。</p>
<p id="result" role="status"></p>
<button type="button" id="again" class="link" hidden>バナーをもう一度表示</button>

<div class="cookie" id="cookie" role="region" aria-label="Cookieの利用について">
  <p>このサイトでは、使いやすさの改善のためにCookieを使います。必要なもの以外は、あなたが選べます。</p>
  <div class="actions">
    <button type="button" class="btn" data-choice="必要なCookieだけを許可しました">必要なものだけ</button>
    <button type="button" class="btn" data-choice="すべてのCookieを許可しました">すべて許可</button>
  </div>
</div>`,
    css: `body { place-items: start center; padding-top: 24px; }
.page { margin: 0; color: #4a4f6e; }
#result { margin: 8px 0 0; font-weight: 700; color: #0b7a5a; }
.link { margin-top: 4px; border: 0; background: none; color: #2e5bff; font: inherit; text-decoration: underline; cursor: pointer; }
.cookie {
  position: fixed; left: 12px; right: 12px; bottom: 12px;
  padding: 14px 16px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 14px;
  box-shadow: 0 10px 30px rgba(23, 26, 51, 0.2);
}
.cookie p { margin: 0 0 10px; font-size: 13px; }
.actions { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; }
.btn {
  min-height: 40px; padding: 0 14px; border: 2px solid #171a33; border-radius: 10px;
  background: #fff; color: #171a33; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer;
}
.btn:hover { background: #171a33; color: #fff; }`,
    js: `const cookie = document.getElementById('cookie');
const result = document.getElementById('result');
const again = document.getElementById('again');
cookie.querySelectorAll('[data-choice]').forEach((b) => {
  b.addEventListener('click', () => {
    cookie.hidden = true;
    result.textContent = b.dataset.choice;
    again.hidden = false;
  });
});
again.addEventListener('click', () => {
  cookie.hidden = false;
  result.textContent = '';
  again.hidden = true;
});`,
  },

  /* ---------------- 表示 ---------------- */
  {
    id: 'table',
    cat: '表示',
    name: 'テーブル(並べ替え付き)',
    en: 'Data table / Sortable table',
    alias: ['表', 'データテーブル', '一覧表', 'ソート', '並べ替え'],
    desc: '行と列で数値や項目を比べる表。見出しを押すと並べ替えられる。',
    when: '複数の項目を横に比べたいとき。数字は右揃えにして、桁をそろえます。並べ替え中の列は矢印で示します。',
    h: 260,
    html: `<table>
  <caption>今月の売上</caption>
  <thead>
    <tr>
      <th scope="col"><button type="button" data-col="0">店舗</button></th>
      <th scope="col" class="num"><button type="button" data-col="1" data-num>売上(円)</button></th>
      <th scope="col" class="num"><button type="button" data-col="2" data-num>前月比</button></th>
    </tr>
  </thead>
  <tbody>
    <tr><td>札幌店</td><td class="num">1,240,000</td><td class="num">+8%</td></tr>
    <tr><td>仙台店</td><td class="num">980,000</td><td class="num">-3%</td></tr>
    <tr><td>東京店</td><td class="num">2,150,000</td><td class="num">+12%</td></tr>
    <tr><td>福岡店</td><td class="num">1,010,000</td><td class="num">+1%</td></tr>
  </tbody>
</table>`,
    css: `table { width: 320px; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; font-size: 14px; }
caption { text-align: left; font-weight: 700; margin-bottom: 6px; }
th, td { padding: 8px 12px; border-bottom: 1.5px solid #e6e8f0; text-align: left; }
.num { text-align: right; font-variant-numeric: tabular-nums; }
th button {
  width: 100%; min-height: 32px; padding: 0; border: 0; background: none;
  font: inherit; font-weight: 700; color: #4a4f6e; text-align: inherit; cursor: pointer;
}
th[aria-sort] button { color: #171a33; }
th[aria-sort="ascending"] button::after { content: " ▲"; font-size: 11px; }
th[aria-sort="descending"] button::after { content: " ▼"; font-size: 11px; }
th button:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }
tbody tr:hover { background: #f5f6fa; }`,
    js: `const tbody = document.querySelector('tbody');
const heads = document.querySelectorAll('th');
heads.forEach((th) => {
  const btn = th.querySelector('button');
  btn.addEventListener('click', () => {
    const col = Number(btn.dataset.col);
    const isNum = btn.hasAttribute('data-num');
    const asc = th.getAttribute('aria-sort') !== 'ascending';
    heads.forEach((h) => h.removeAttribute('aria-sort'));
    th.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
    const val = (tr) => {
      const t = tr.children[col].textContent;
      return isNum ? parseFloat(t.replace(/,/g, '')) : t;
    };
    const rows = [...tbody.rows].sort((a, b) => {
      const x = val(a), y = val(b);
      const d = isNum ? x - y : x.localeCompare(y, 'ja');
      return asc ? d : -d;
    });
    rows.forEach((r) => tbody.appendChild(r));
  });
});`,
  },
  {
    id: 'carousel',
    cat: '表示',
    name: 'カルーセル',
    en: 'Carousel',
    alias: ['スライダー', 'スライドショー', '画像スライダー', 'バナースライダー', 'カルーセルスライダー'],
    desc: '複数のパネルを横に並べ、矢印や点で1枚ずつ切り替えて見せる部品。',
    when: '同じ重みの写真や事例を見せるとき。2枚目以降はあまり見られないので、大事な情報は1枚目に。自動で動かす場合は、止めるボタンを必ず付けます。',
    h: 260,
    html: `<section class="carousel" aria-roledescription="カルーセル" aria-label="おすすめ">
  <div class="viewport">
    <div class="track" id="track">
      <div class="slide" role="group" aria-roledescription="スライド" aria-label="1 / 3" style="background:#2e5bff">冬のセール開催中</div>
      <div class="slide" role="group" aria-roledescription="スライド" aria-label="2 / 3" style="background:#0f9d77">新しい講座が始まります</div>
      <div class="slide" role="group" aria-roledescription="スライド" aria-label="3 / 3" style="background:#7b4dff">アプリをリニューアル</div>
    </div>
  </div>
  <button type="button" class="arrow prev" aria-label="前のスライド">‹</button>
  <button type="button" class="arrow next" aria-label="次のスライド">›</button>
  <div class="dots" role="group" aria-label="表示するスライド">
    <button type="button" aria-label="スライド1" aria-current="true"></button>
    <button type="button" aria-label="スライド2"></button>
    <button type="button" aria-label="スライド3"></button>
  </div>
</section>`,
    css: `.carousel { position: relative; width: 320px; }
.viewport { overflow: hidden; border-radius: 14px; }
.track { display: flex; transition: transform 0.3s ease; }
.slide {
  flex: 0 0 100%; height: 150px; display: grid; place-items: center;
  color: #fff; font-size: 18px; font-weight: 700;
}
.arrow {
  position: absolute; top: 53px; width: 44px; height: 44px; border: 0; border-radius: 50%;
  background: rgba(255, 255, 255, 0.92); color: #171a33; font-size: 26px; line-height: 1; cursor: pointer;
  box-shadow: 0 2px 8px rgba(23, 26, 51, 0.25);
}
.prev { left: 8px; }
.next { right: 8px; }
.arrow:focus-visible, .dots button:focus-visible { outline: 3px solid #171a33; outline-offset: 2px; }
.dots { display: flex; justify-content: center; gap: 4px; margin-top: 6px; }
.dots button { width: 28px; height: 28px; border: 0; background: none; cursor: pointer; position: relative; }
.dots button::after { content: ""; position: absolute; inset: 9px; border-radius: 50%; background: #c4c8d8; }
.dots button[aria-current="true"]::after { background: #171a33; }
@media (prefers-reduced-motion: reduce) { .track { transition: none; } }`,
    js: `const track = document.getElementById('track');
const dots = [...document.querySelectorAll('.dots button')];
const count = dots.length;
let index = 0;
function go(i) {
  index = (i + count) % count;
  track.style.transform = 'translateX(' + (-index * 100) + '%)';
  dots.forEach((d, j) => {
    if (j === index) d.setAttribute('aria-current', 'true');
    else d.removeAttribute('aria-current');
  });
}
document.querySelector('.prev').addEventListener('click', () => go(index - 1));
document.querySelector('.next').addEventListener('click', () => go(index + 1));
dots.forEach((d, j) => d.addEventListener('click', () => go(j)));`,
  },
  {
    id: 'empty-state',
    cat: '表示',
    name: '空の状態',
    en: 'Empty state',
    alias: ['エンプティステート', '0件表示', 'データなし画面', '初回画面', 'ゼロ件'],
    desc: 'データがまだ1件もないときに出す画面。何が表示される場所か、次に何をすればいいかを伝える。',
    when: '一覧画面の初回など。「データがありません」で終わらせず、最初の1件を作るボタンを置きます。',
    h: 270,
    html: `<div class="wrap">
  <div class="empty" id="empty">
    <div class="ill" aria-hidden="true"></div>
    <h2>まだメモがありません</h2>
    <p>最初のメモを作ると、ここに一覧で表示されます。</p>
    <button type="button" class="btn" id="add">最初のメモを作る</button>
  </div>
  <ul id="list" hidden></ul>
</div>`,
    css: `.wrap { width: 300px; }
.empty { display: grid; justify-items: center; gap: 8px; text-align: center; padding: 16px; border: 2px dashed #d5d8e3; border-radius: 16px; }
.ill { width: 56px; height: 44px; border: 3px solid #b9bdd0; border-radius: 8px; position: relative; }
.ill::after { content: ""; position: absolute; left: 10px; right: 10px; top: 12px; height: 3px; background: #b9bdd0; box-shadow: 0 8px 0 #b9bdd0; }
h2 { margin: 4px 0 0; font-size: 17px; }
p { margin: 0; font-size: 14px; color: #4a4f6e; }
.btn {
  min-height: 44px; padding: 0 18px; margin-top: 4px; border: 0; border-radius: 10px;
  background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
#list { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
#list li { padding: 10px 12px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 10px; }`,
    js: `const empty = document.getElementById('empty');
const list = document.getElementById('list');
document.getElementById('add').addEventListener('click', () => {
  empty.hidden = true;
  list.hidden = false;
  const li = document.createElement('li');
  li.textContent = '新しいメモ(作成しました)';
  list.appendChild(li);
});`,
  },
  {
    id: 'timeline',
    cat: '表示',
    name: 'タイムライン',
    en: 'Timeline',
    alias: ['履歴', '配送状況', '進行状況', 'アクティビティログ', '経過表示'],
    desc: '出来事を時間の順に、縦の線でつないで並べる表示。',
    when: '注文の配送状況や、作業の履歴など。いまどの段階かを強調し、終わったものと、これからのものを見分けられるようにします。',
    h: 300,
    html: `<div class="wrap">
  <ol class="tl" id="tl">
    <li class="done"><time>12/1 10:00</time><span>ご注文を受け付けました</span></li>
    <li class="now" aria-current="step"><time>12/1 15:20</time><span>発送の準備をしています</span></li>
    <li><time>-</time><span>発送しました</span></li>
    <li><time>-</time><span>お届けしました</span></li>
  </ol>
  <button type="button" class="btn-outline" id="next">次の状態へ進める(デモ)</button>
</div>`,
    css: `.wrap { width: 280px; display: grid; gap: 10px; }
.tl { list-style: none; margin: 0; padding: 0; }
.tl li { position: relative; padding: 0 0 14px 28px; display: grid; font-size: 14px; color: #8a8fae; }
.tl li::before {
  content: ""; position: absolute; left: 4px; top: 4px; width: 12px; height: 12px;
  border-radius: 50%; border: 2px solid #c4c8d8; background: #fff;
}
.tl li:not(:last-child)::after { content: ""; position: absolute; left: 10px; top: 20px; bottom: 0; width: 2px; background: #e6e8f0; }
.tl li.done { color: #4a4f6e; }
.tl li.done::before { background: #0b7a5a; border-color: #0b7a5a; }
.tl li.now { color: #171a33; font-weight: 700; }
.tl li.now::before { border-color: #2e5bff; box-shadow: 0 0 0 4px rgba(46, 91, 255, 0.2); }
time { font-size: 12px; font-weight: 400; }
.btn-outline {
  min-height: 40px; border: 2px solid #171a33; border-radius: 10px;
  background: #fff; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer;
}`,
    js: `const items = [...document.querySelectorAll('#tl li')];
const next = document.getElementById('next');
next.addEventListener('click', () => {
  const i = items.findIndex((li) => li.classList.contains('now'));
  if (i === -1) {
    // 最初からやり直す
    items.forEach((li, j) => {
      li.className = j === 0 ? 'done' : j === 1 ? 'now' : '';
      li.removeAttribute('aria-current');
      if (j > 1) li.querySelector('time').textContent = '-';
    });
    items[1].setAttribute('aria-current', 'step');
    next.textContent = '次の状態へ進める(デモ)';
    return;
  }
  items[i].className = 'done';
  items[i].removeAttribute('aria-current');
  const now = new Date();
  const stamp = (now.getMonth() + 1) + '/' + now.getDate() + ' ' + now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
  if (items[i + 1]) {
    items[i + 1].className = 'now';
    items[i + 1].setAttribute('aria-current', 'step');
    items[i + 1].querySelector('time').textContent = stamp;
  } else {
    next.textContent = 'はじめに戻す';
  }
});`,
  },

  /* ---------------- レイアウト ---------------- */
  {
    id: 'header',
    cat: 'レイアウト',
    name: 'ヘッダー(グローバルナビ)',
    en: 'Header / Global navigation',
    alias: ['グローバルナビ', 'グローバルナビゲーション', 'ナビゲーションバー', 'ナビバー', 'ヘッダーメニュー', 'トップバー'],
    desc: 'ページの一番上にある帯。ロゴ、主要なページへのリンク(グローバルナビ)、目立たせたい操作が入る。',
    when: 'すべてのページで同じ位置・同じ並びにします。いまいるページは、色だけでなく下線などでも示します。',
    h: 200,
    html: `<div class="wrap">
  <header class="hd">
    <a class="logo" href="#">Sample</a>
    <nav aria-label="メイン">
      <ul>
        <li><a href="#" aria-current="page">ホーム</a></li>
        <li><a href="#">サービス</a></li>
        <li><a href="#">料金</a></li>
      </ul>
    </nav>
    <a class="cta" href="#">お問い合わせ</a>
  </header>
  <p class="msg" role="status">いまのページ: ホーム</p>
</div>`,
    css: `body { place-items: start stretch; padding: 0; }
.hd {
  display: flex; align-items: center; gap: 16px; padding: 0 16px; min-height: 60px;
  background: #fff; border-bottom: 1.5px solid #e6e8f0; flex-wrap: wrap;
}
.logo { font-weight: 800; font-size: 18px; color: #171a33; text-decoration: none; }
nav { margin-left: auto; }
nav ul { list-style: none; display: flex; gap: 4px; margin: 0; padding: 0; }
nav a {
  display: inline-flex; align-items: center; min-height: 44px; padding: 0 10px;
  color: #4a4f6e; text-decoration: none; font-size: 14px;
}
nav a[aria-current="page"] { color: #171a33; font-weight: 700; box-shadow: inset 0 -3px 0 #2e5bff; }
.cta {
  display: inline-flex; align-items: center; min-height: 40px; padding: 0 14px;
  border-radius: 999px; background: #2e5bff; color: #fff; font-size: 14px; font-weight: 700; text-decoration: none;
}
a:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }
.msg { margin: 16px; font-size: 14px; color: #4a4f6e; }`,
    js: `const msg = document.querySelector('.msg');
document.querySelectorAll('nav a').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('nav a').forEach((x) => x.removeAttribute('aria-current'));
    a.setAttribute('aria-current', 'page');
    msg.textContent = 'いまのページ: ' + a.textContent;
  });
});
document.querySelectorAll('.logo, .cta').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    msg.textContent = '「' + a.textContent + '」を押しました';
  });
});`,
  },
  {
    id: 'hero',
    cat: 'レイアウト',
    name: 'ファーストビュー(ヒーロー)',
    en: 'Hero section',
    alias: ['ファーストビュー', 'FV', 'メインビジュアル', 'キービジュアル', 'MV', 'ヒーローエリア', 'ヒーローセクション'],
    desc: 'ページを開いて最初に見える、いちばん大きな見出しのエリア。何のページかと、最初の行動を伝える。',
    when: 'トップページやランディングページの先頭に。見出しは「何ができるか」を一文で、ボタンは1つか2つに絞ります。',
    h: 300,
    html: `<section class="hero">
  <p class="kicker">はじめてのUIデザイン講座</p>
  <h1>見て、触って、覚える。</h1>
  <p class="sub">ボタンやフォームを実際に動かしながら、使いやすい画面の作り方を学べます。</p>
  <div class="actions">
    <a class="btn" href="#">無料で始める</a>
    <a class="link" href="#">講座の内容を見る</a>
  </div>
  <p class="msg" role="status"></p>
</section>`,
    css: `body { place-items: stretch; padding: 0; }
.hero {
  display: grid; align-content: center; justify-items: start; gap: 10px; padding: 24px 28px;
  background: linear-gradient(120deg, #171a33 0%, #2e3a8c 100%); color: #fff;
}
.kicker { margin: 0; font-size: 13px; color: #c9d3ff; }
h1 { margin: 0; font-size: 30px; line-height: 1.3; }
.sub { margin: 0; max-width: 26em; font-size: 14px; color: #dfe4ff; }
.actions { display: flex; align-items: center; gap: 16px; margin-top: 6px; flex-wrap: wrap; }
.btn {
  display: inline-flex; align-items: center; min-height: 46px; padding: 0 20px;
  border-radius: 10px; background: #ffd84a; color: #171a33; font-weight: 700; text-decoration: none;
}
.link { color: #fff; font-weight: 700; text-underline-offset: 4px; }
a:focus-visible { outline: 3px solid #ffd84a; outline-offset: 3px; }
.msg { margin: 0; min-height: 1.6em; font-size: 13px; color: #c9d3ff; }`,
    js: `const msg = document.querySelector('.msg');
document.querySelectorAll('.actions a').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    msg.textContent = '「' + a.textContent + '」のページへ進みます';
  });
});`,
  },
  {
    id: 'footer',
    cat: 'レイアウト',
    name: 'フッター',
    en: 'Footer',
    alias: ['フッターナビ', 'サイトマップ', 'コピーライト', 'ページ下部'],
    desc: 'ページの一番下にあるエリア。サイト内の主要なリンク、会社情報、著作権表示などをまとめる。',
    when: 'ページを最後まで読んだ人の「次の行き先」として。リンクはグループに分け、見出しを付けます。',
    h: 260,
    html: `<footer class="ft">
  <div class="cols">
    <nav aria-label="サービス">
      <h2>サービス</h2>
      <ul><li><a href="#">機能一覧</a></li><li><a href="#">料金</a></li><li><a href="#">導入事例</a></li></ul>
    </nav>
    <nav aria-label="会社">
      <h2>会社</h2>
      <ul><li><a href="#">会社概要</a></li><li><a href="#">採用情報</a></li></ul>
    </nav>
    <nav aria-label="サポート">
      <h2>サポート</h2>
      <ul><li><a href="#">よくある質問</a></li><li><a href="#">お問い合わせ</a></li><li><a href="#">プライバシーポリシー</a></li></ul>
    </nav>
  </div>
  <p class="copy">© 2026 Sample Inc.</p>
</footer>`,
    css: `body { place-items: end stretch; padding: 0; }
.ft { padding: 20px 24px 14px; background: #171a33; color: #c9cdea; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 16px; }
h2 { margin: 0 0 6px; font-size: 13px; color: #fff; }
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
a { display: inline-block; padding: 3px 0; color: #c9cdea; font-size: 13px; text-decoration: none; }
a:hover { color: #fff; text-decoration: underline; }
a:focus-visible { outline: 3px solid #ffd84a; outline-offset: 2px; }
.copy { margin: 16px 0 0; padding-top: 10px; border-top: 1px solid #333863; font-size: 12px; }`,
    js: `// デモ用: リンクを押しても移動しない
document.querySelectorAll('.ft a').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.copy').textContent = '「' + a.textContent + '」のページへ移動します';
  });
});`,
  },
]
