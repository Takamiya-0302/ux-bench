// ギャラリーの参考コード(後半)。parts は使っているUI部品の名前(UI部品辞典の名前と同じ)

export const GALLERY_CODE_B = {
  tabbar: {
    parts: ['ボトムナビゲーション', 'バッジ', 'カード'],
    h: 540,
    html: `<main class="phone">
  <header class="bar"><h1 id="title">ホーム</h1></header>
  <section class="content" id="content" aria-live="polite"></section>
  <nav class="bnav" aria-label="メイン">
    <button type="button" data-tab="home" aria-current="page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/></svg>ホーム</button>
    <button type="button" data-tab="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>さがす</button>
    <button type="button" data-tab="news"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg><span class="badge" id="badge">3</span></span><span id="news-label">お知らせ</span></button>
    <button type="button" data-tab="me"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>マイページ</button>
  </nav>
</main>`,
    css: `.phone { width: min(100%, 340px); height: 480px; display: flex; flex-direction: column; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 28px; overflow: hidden; }
.bar { padding: 14px 16px 10px; border-bottom: 1.5px solid #e6e8f0; }
h1 { margin: 0; font-size: 18px; }
.content { flex: 1; overflow: auto; padding: 12px 16px; display: grid; gap: 8px; align-content: start; }
.card { padding: 12px 14px; border: 1.5px solid #d5d8e3; border-radius: 12px; font-size: 14px; }
.card small { display: block; color: #4a4f6e; }
.bnav { display: flex; border-top: 1.5px solid #e6e8f0; }
.bnav button { flex: 1; min-height: 60px; display: grid; justify-items: center; align-content: center; gap: 2px; border: 0; background: none; color: #6b7090; font: inherit; font-size: 11px; cursor: pointer; }
.bnav svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; }
.bnav button[aria-current="page"] { color: #2e5bff; font-weight: 700; }
.ic { position: relative; display: inline-flex; }
.badge { position: absolute; top: -6px; right: -10px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; background: #c4221b; color: #fff; font-size: 11px; font-weight: 700; line-height: 18px; }`,
    js: `const PAGES = {
  home: ['ホーム', [['今日の予定', '3コマの授業があります'], ['おすすめ', '新しい講座が公開されました']]],
  search: ['さがす', [['人気のキーワード', 'UI / 配色 / アクセシビリティ']]],
  news: ['お知らせ', [['メンテナンス', '12/5 2:00〜4:00'], ['新機能', 'ダークモードに対応しました'], ['お知らせ', '年末年始の営業について']]],
  me: ['マイページ', [['プロフィール', '表示名・アイコンの変更'], ['設定', '通知・言語']]],
};
const content = document.getElementById('content');
function show(tab) {
  const [title, cards] = PAGES[tab];
  document.getElementById('title').textContent = title;
  content.innerHTML = cards.map(([t, s]) => '<div class="card"><strong>' + t + '</strong><small>' + s + '</small></div>').join('');
  document.querySelectorAll('.bnav button').forEach((b) => {
    if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  if (tab === 'news') {
    const badge = document.getElementById('badge');
    if (badge) badge.remove(); // 開いたら既読
  }
}
document.querySelectorAll('.bnav button').forEach((b) => b.addEventListener('click', () => show(b.dataset.tab)));
show('home');`,
  },

  error: {
    parts: ['スケルトン', 'プログレスバーとスピナー', '主ボタン', 'アラート'],
    h: 480,
    html: `<main class="screen">
  <h1>ニュース</h1>
  <div id="view" aria-live="polite"></div>
</main>`,
    css: `.screen { width: min(100%, 360px); display: grid; gap: 12px; align-content: start; }
h1 { margin: 0; font-size: 22px; }
.sk { display: grid; gap: 10px; }
.sk div { height: 64px; border-radius: 12px; background: linear-gradient(90deg, #e6e8f0 25%, #f3f4f8 50%, #e6e8f0 75%); background-size: 200% 100%; animation: shimmer 1.4s linear infinite; }
@keyframes shimmer { to { background-position: -200% 0; } }
.error { display: grid; justify-items: center; gap: 8px; padding: 20px; text-align: center; border: 2px dashed #f0a79d; border-radius: 16px; }
.mark { width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; border: 3px solid #d9381e; color: #d9381e; font-size: 24px; font-weight: 800; }
.error h2 { margin: 0; font-size: 17px; }
.error p { margin: 0; font-size: 14px; color: #4a4f6e; }
.btn { min-height: 44px; padding: 0 18px; border: 0; border-radius: 10px; background: #d9381e; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.list li { padding: 12px 14px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px; font-size: 14px; }
@media (prefers-reduced-motion: reduce) { .sk div { animation: none; } }`,
    js: `const view = document.getElementById('view');
let attempt = 0;
function loading() {
  view.innerHTML = '<div class="sk" aria-busy="true" aria-label="読み込み中"><div></div><div></div><div></div></div>';
}
function error() {
  view.innerHTML =
    '<div class="error" role="alert"><span class="mark" aria-hidden="true">!</span>' +
    '<h2>ニュースを読み込めませんでした</h2>' +
    '<p>通信が不安定なようです。電波のよい場所で、もう一度お試しください。</p>' +
    '<button type="button" class="btn" id="retry">もう一度読み込む</button></div>';
  document.getElementById('retry').addEventListener('click', load);
}
function list() {
  view.innerHTML = '<ul class="list"><li>新しい講座を公開しました</li><li>メンテナンスのお知らせ</li><li>アプリを更新しました</li></ul>';
}
function load() {
  attempt += 1;
  loading();
  // デモ: 1回目は失敗、2回目は成功する
  setTimeout(() => (attempt === 1 ? error() : list()), 1200);
}
load();`,
  },

  settings: {
    parts: ['スイッチ', 'セレクトボックス', '破壊的ボタン', '確認ダイアログ', 'トースト'],
    h: 560,
    html: `<main class="screen">
  <h1>設定</h1>
  <section class="group" aria-labelledby="g1">
    <h2 id="g1">通知</h2>
    <div class="row"><span id="l1">メールで受け取る</span><button type="button" class="sw" role="switch" aria-checked="true" aria-labelledby="l1"></button></div>
    <div class="row"><span id="l2">プッシュ通知</span><button type="button" class="sw" role="switch" aria-checked="false" aria-labelledby="l2"></button></div>
  </section>
  <section class="group" aria-labelledby="g2">
    <h2 id="g2">表示</h2>
    <div class="row">
      <label for="lang">言語</label>
      <select id="lang"><option>日本語</option><option>English</option></select>
    </div>
  </section>
  <section class="group danger-zone" aria-labelledby="g3">
    <h2 id="g3">アカウント</h2>
    <p>削除すると、作成したデータはすべて消え、元に戻せません。</p>
    <button type="button" class="btn-danger" id="del">アカウントを削除</button>
  </section>
  <div class="toasts" role="status" aria-live="polite"></div>
  <dialog id="dlg" role="alertdialog" aria-labelledby="dt" aria-describedby="dd">
    <h2 id="dt">アカウントを削除しますか?</h2>
    <p id="dd">作成したデータはすべて消え、元に戻せません。</p>
    <div class="actions">
      <button type="button" class="btn-outline" id="cancel">キャンセル</button>
      <button type="button" class="btn-danger" id="ok">削除する</button>
    </div>
  </dialog>
</main>`,
    css: `.screen { width: min(100%, 380px); display: grid; gap: 14px; }
h1 { margin: 0; font-size: 22px; }
.group { padding: 4px 14px 10px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 14px; }
.group h2 { margin: 10px 0 4px; font-size: 13px; color: #4a4f6e; }
.row { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 52px; border-top: 1px solid #eef0f6; }
.row:first-of-type { border-top: 0; }
label { font-weight: 400; }
select { min-height: 40px; padding: 0 10px; border: 1.5px solid #b9bdd0; border-radius: 8px; font: inherit; background: #fff; }
.sw { position: relative; flex: none; width: 52px; height: 32px; border: 0; border-radius: 16px; background: #b9bdd0; cursor: pointer; }
.sw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 26px; height: 26px; border-radius: 50%; background: #fff; transition: transform 0.15s; }
.sw[aria-checked="true"] { background: #0b7a5a; }
.sw[aria-checked="true"]::after { transform: translateX(20px); }
.danger-zone p { margin: 0 0 10px; font-size: 13px; color: #4a4f6e; }
.btn-danger, .btn-outline { min-height: 44px; padding: 0 16px; border-radius: 10px; font: inherit; font-weight: 700; cursor: pointer; }
.btn-danger { border: 0; background: #c4221b; color: #fff; }
.btn-outline { border: 2px solid #171a33; background: #fff; }
dialog { width: min(320px, 90vw); border: 0; border-radius: 16px; padding: 22px; }
dialog::backdrop { background: rgba(10, 12, 30, 0.55); }
dialog h2 { margin: 0 0 8px; font-size: 17px; }
dialog p { margin: 0 0 18px; font-size: 14px; color: #4a4f6e; }
.actions { display: flex; justify-content: flex-end; gap: 8px; }
.toasts { position: fixed; left: 0; right: 0; bottom: 16px; display: grid; justify-items: center; }
.toast { padding: 10px 16px; border-radius: 10px; background: #171a33; color: #fff; font-size: 14px; }
@media (prefers-reduced-motion: reduce) { .sw::after { transition: none; } }`,
    js: `const area = document.querySelector('.toasts');
function toast(msg) {
  area.innerHTML = '<div class="toast">' + msg + '</div>';
  setTimeout(() => { area.innerHTML = ''; }, 2200);
}
document.querySelectorAll('.sw').forEach((sw) => {
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(on));
    const label = document.getElementById(sw.getAttribute('aria-labelledby')).textContent;
    toast(label + 'を' + (on ? 'オンにしました' : 'オフにしました'));
  });
});
document.getElementById('lang').addEventListener('change', (e) => toast('言語を「' + e.target.value + '」にしました'));
const dlg = document.getElementById('dlg');
document.getElementById('del').addEventListener('click', () => {
  dlg.showModal();
  document.getElementById('cancel').focus();
});
document.getElementById('cancel').addEventListener('click', () => dlg.close());
document.getElementById('ok').addEventListener('click', () => {
  dlg.close();
  toast('アカウントを削除しました(デモなので実際には消えていません)');
});`,
  },

  product: {
    parts: ['カルーセル', '星評価', '数量ステッパー', '主ボタン', 'バッジ', 'トースト'],
    h: 620,
    html: `<main class="screen">
  <header class="bar">
    <strong>Shop</strong>
    <span class="cart" aria-label="カート 0点" id="cart">🛒<span class="badge" id="count" hidden>0</span></span>
  </header>
  <div class="photo" id="photo" role="img" aria-label="商品写真(ネイビー)"></div>
  <div class="dots" role="group" aria-label="写真を切り替える">
    <button type="button" aria-label="写真1" aria-current="true"></button>
    <button type="button" aria-label="写真2"></button>
    <button type="button" aria-label="写真3"></button>
  </div>
  <h1>キャンバストートバッグ</h1>
  <p class="rating" aria-label="評価 5点中4.3点、レビュー128件"><span aria-hidden="true">★★★★☆</span> 4.3(128件)</p>
  <p class="price">3,980円<small>(税込)</small></p>
  <fieldset class="colors">
    <legend>色</legend>
    <label><input type="radio" name="c" value="ネイビー" checked><span style="background:#2a3a6b"></span>ネイビー</label>
    <label><input type="radio" name="c" value="ベージュ"><span style="background:#d9c6a5"></span>ベージュ</label>
  </fieldset>
  <div class="buy">
    <div class="qty" role="group" aria-label="数量">
      <button type="button" id="minus" aria-label="1つ減らす">−</button>
      <output id="q">1</output>
      <button type="button" id="plus" aria-label="1つ増やす">＋</button>
    </div>
    <button type="button" class="btn" id="add">カートに入れる</button>
  </div>
  <div class="toasts" role="status" aria-live="polite"></div>
</main>`,
    css: `.screen { width: min(100%, 380px); display: grid; gap: 10px; }
.bar { display: flex; justify-content: space-between; align-items: center; }
.cart { position: relative; font-size: 22px; }
.badge { position: absolute; top: -6px; right: -10px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; background: #c4221b; color: #fff; font-size: 11px; font-weight: 700; line-height: 18px; text-align: center; }
.photo { height: 180px; border-radius: 16px; background: #2a3a6b; transition: background 0.2s; }
.dots { display: flex; justify-content: center; gap: 2px; }
.dots button { width: 28px; height: 28px; border: 0; background: none; position: relative; cursor: pointer; }
.dots button::after { content: ""; position: absolute; inset: 10px; border-radius: 50%; background: #c4c8d8; }
.dots button[aria-current="true"]::after { background: #171a33; }
h1 { margin: 0; font-size: 20px; }
.rating { margin: 0; font-size: 14px; color: #4a4f6e; }
.rating span { color: #f2a705; letter-spacing: 1px; }
.price { margin: 0; font-size: 24px; font-weight: 800; }
.price small { font-size: 12px; font-weight: 400; color: #4a4f6e; }
.colors { border: 0; margin: 0; padding: 0; display: flex; gap: 8px; flex-wrap: wrap; }
.colors legend { font-size: 13px; font-weight: 700; margin-bottom: 4px; padding: 0; }
.colors label { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1.5px solid #d5d8e3; border-radius: 10px; cursor: pointer; font-size: 14px; }
.colors label:has(input:checked) { border: 2px solid #171a33; font-weight: 700; }
.colors input { position: absolute; opacity: 0; }
.colors label:has(input:focus-visible) { outline: 3px solid #2e5bff; outline-offset: 2px; }
.colors span { width: 18px; height: 18px; border-radius: 50%; }
.buy { display: flex; gap: 8px; }
.qty { display: inline-flex; border: 1.5px solid #b9bdd0; border-radius: 10px; overflow: hidden; }
.qty button { width: 44px; border: 0; background: #f3f4f8; font-size: 18px; cursor: pointer; }
.qty button:disabled { color: #b9bdd0; cursor: not-allowed; }
.qty output { width: 40px; display: grid; place-items: center; font-weight: 700; }
.btn { flex: 1; min-height: 48px; border: 0; border-radius: 10px; background: #171a33; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.toasts { position: fixed; left: 0; right: 0; bottom: 16px; display: grid; justify-items: center; }
.toast { padding: 10px 16px; border-radius: 10px; background: #171a33; color: #fff; font-size: 14px; }
@media (prefers-reduced-motion: reduce) { .photo { transition: none; } }`,
    js: `const SHADES = { 'ネイビー': ['#2a3a6b', '#3b4f8f', '#1d2a50'], 'ベージュ': ['#d9c6a5', '#e6d7bc', '#c4ad86'] };
let photo = 0;
let qty = 1;
let inCart = 0;
const color = () => document.querySelector('[name=c]:checked').value;
function paint() {
  const el = document.getElementById('photo');
  el.style.background = SHADES[color()][photo];
  el.setAttribute('aria-label', '商品写真' + (photo + 1) + '(' + color() + ')');
  document.querySelectorAll('.dots button').forEach((b, i) => {
    if (i === photo) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
}
document.querySelectorAll('.dots button').forEach((b, i) => b.addEventListener('click', () => { photo = i; paint(); }));
document.querySelectorAll('[name=c]').forEach((r) => r.addEventListener('change', paint));
function setQty(v) {
  qty = Math.min(5, Math.max(1, v));
  document.getElementById('q').textContent = qty;
  document.getElementById('minus').disabled = qty === 1;
  document.getElementById('plus').disabled = qty === 5;
}
document.getElementById('minus').addEventListener('click', () => setQty(qty - 1));
document.getElementById('plus').addEventListener('click', () => setQty(qty + 1));
document.getElementById('add').addEventListener('click', () => {
  inCart += qty;
  const count = document.getElementById('count');
  count.hidden = false;
  count.textContent = inCart;
  document.getElementById('cart').setAttribute('aria-label', 'カート ' + inCart + '点');
  const area = document.querySelector('.toasts');
  area.innerHTML = '<div class="toast">' + color() + ' を ' + qty + '点 カートに入れました</div>';
  setTimeout(() => { area.innerHTML = ''; }, 2500);
});
setQty(1);
paint();`,
  },

  chat: {
    parts: ['テキストエリア', 'アイコンボタン', 'アバター', 'ボタンの状態'],
    h: 560,
    html: `<main class="phone">
  <header class="bar">
    <span class="av" aria-hidden="true">サ</span>
    <div><strong>サポート</strong><small>ふだん数分で返信します</small></div>
  </header>
  <ol class="log" id="log" aria-live="polite">
    <li class="them">こんにちは。どのようなご用件でしょうか?</li>
  </ol>
  <form class="composer" id="form">
    <label for="msg" class="sr">メッセージ</label>
    <textarea id="msg" rows="1" placeholder="メッセージを入力"></textarea>
    <button type="submit" id="send" aria-label="送信" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2-6z"/></svg>
    </button>
  </form>
</main>`,
    css: `.phone { width: min(100%, 360px); height: 500px; display: flex; flex-direction: column; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 28px; overflow: hidden; }
.bar { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1.5px solid #e6e8f0; }
.bar small { display: block; font-size: 12px; color: #4a4f6e; }
.av { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; background: #2e5bff; color: #fff; font-weight: 700; }
.log { flex: 1; overflow: auto; list-style: none; margin: 0; padding: 14px; display: flex; flex-direction: column; gap: 8px; background: #f7f8fb; }
.log li { max-width: 78%; padding: 10px 14px; border-radius: 18px; font-size: 14px; white-space: pre-wrap; }
.them { align-self: flex-start; background: #e6e8f0; border-bottom-left-radius: 4px; }
.me { align-self: flex-end; background: #2e5bff; color: #fff; border-bottom-right-radius: 4px; }
.typing { display: inline-flex; gap: 4px; }
.typing i { width: 7px; height: 7px; border-radius: 50%; background: #6b7090; animation: hop 1.2s ease-in-out infinite; }
.typing i:nth-child(2) { animation-delay: 0.15s; }
.typing i:nth-child(3) { animation-delay: 0.3s; }
@keyframes hop { 30% { transform: translateY(-5px); } }
.composer { display: flex; gap: 8px; padding: 10px; border-top: 1.5px solid #e6e8f0; }
.composer textarea { flex: 1; min-height: 44px; max-height: 96px; padding: 10px 14px; border: 1.5px solid #b9bdd0; border-radius: 22px; font: inherit; resize: none; }
.composer button { width: 44px; height: 44px; flex: none; border: 0; border-radius: 50%; background: #2e5bff; cursor: pointer; }
.composer button:disabled { background: #d5d8e3; cursor: not-allowed; }
.composer svg { width: 20px; height: 20px; fill: #fff; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
@media (prefers-reduced-motion: reduce) { .typing i { animation: none; } }`,
    js: `const log = document.getElementById('log');
const msg = document.getElementById('msg');
const send = document.getElementById('send');
function add(text, who) {
  const li = document.createElement('li');
  li.className = who;
  if (text === null) li.innerHTML = '<span class="typing" aria-label="入力中"><i></i><i></i><i></i></span>';
  else li.textContent = text;
  log.appendChild(li);
  log.scrollTop = log.scrollHeight;
  return li;
}
msg.addEventListener('input', () => { send.disabled = !msg.value.trim(); });
// Enter で送信、Shift+Enter で改行
msg.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    document.getElementById('form').requestSubmit();
  }
});
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = msg.value.trim();
  if (!text) return;
  add(text, 'me');
  msg.value = '';
  send.disabled = true;
  const typing = add(null, 'them');
  setTimeout(() => {
    typing.remove();
    add('「' + text + '」についてですね。担当者が確認します(デモの自動返信です)。', 'them');
  }, 1200);
});`,
  },

  notifications: {
    parts: ['タブ', 'バッジ', 'テキストボタン', '空の状態'],
    h: 540,
    html: `<main class="screen">
  <header class="head">
    <h1>お知らせ</h1>
    <button type="button" class="text-btn" id="all">すべて既読にする</button>
  </header>
  <div role="tablist" aria-label="表示する通知" class="tabs">
    <button role="tab" type="button" aria-selected="true" data-f="all">すべて</button>
    <button role="tab" type="button" aria-selected="false" data-f="unread">未読 <span class="badge" id="badge"></span></button>
  </div>
  <ul class="list" id="list" role="tabpanel"></ul>
  <p class="empty" id="empty" hidden>未読のお知らせはありません。</p>
</main>`,
    css: `.screen { width: min(100%, 380px); display: grid; gap: 10px; align-content: start; }
.head { display: flex; justify-content: space-between; align-items: center; }
h1 { margin: 0; font-size: 22px; }
.text-btn { min-height: 40px; padding: 0 8px; border: 0; background: none; color: #2e5bff; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }
.text-btn:disabled { color: #b9bdd0; cursor: default; }
.tabs { display: flex; border-bottom: 1.5px solid #d5d8e3; }
.tabs button { min-height: 44px; padding: 0 16px; border: 0; border-bottom: 3px solid transparent; margin-bottom: -1.5px; background: none; color: #4a4f6e; font: inherit; font-weight: 700; cursor: pointer; }
.tabs button[aria-selected="true"] { color: #171a33; border-bottom-color: #2e5bff; }
.badge { display: inline-block; min-width: 20px; padding: 0 6px; border-radius: 10px; background: #c4221b; color: #fff; font-size: 12px; line-height: 20px; }
.badge:empty { display: none; }
.list { list-style: none; margin: 0; padding: 0; display: grid; }
.list li { display: grid; grid-template-columns: 12px 1fr; gap: 10px; padding: 12px 4px; border-bottom: 1px solid #e6e8f0; cursor: pointer; }
.list li .dot { width: 10px; height: 10px; margin-top: 6px; border-radius: 50%; background: #2e5bff; }
.list li.read .dot { background: transparent; }
.list li.read strong { font-weight: 400; color: #4a4f6e; }
.list small { display: block; color: #4a4f6e; font-size: 12px; }
.empty { margin: 0; padding: 24px; text-align: center; color: #4a4f6e; border: 2px dashed #d5d8e3; border-radius: 12px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }`,
    js: `const ITEMS = [
  { id: 1, title: 'コメントが付きました', time: '5分前', read: false },
  { id: 2, title: '課題の締め切りは明日です', time: '1時間前', read: false },
  { id: 3, title: 'メンテナンスのお知らせ', time: '昨日', read: false },
  { id: 4, title: 'プロフィールを更新しました', time: '3日前', read: true },
];
let filter = 'all';
function render() {
  const unread = ITEMS.filter((i) => !i.read).length;
  document.getElementById('badge').textContent = unread || '';
  document.getElementById('all').disabled = unread === 0;
  const shown = ITEMS.filter((i) => filter === 'all' || !i.read);
  document.getElementById('list').innerHTML = shown.map((i) =>
    '<li data-id="' + i.id + '" class="' + (i.read ? 'read' : '') + '"><span class="dot" aria-hidden="true"></span>' +
    '<span><strong>' + i.title + '</strong>' + (i.read ? '' : '<span class="sr">(未読)</span>') + '<small>' + i.time + '</small></span></li>'
  ).join('');
  document.getElementById('empty').hidden = shown.length > 0;
}
document.getElementById('list').addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  ITEMS.find((i) => i.id === Number(li.dataset.id)).read = true;
  render();
});
document.getElementById('all').addEventListener('click', () => { ITEMS.forEach((i) => { i.read = true; }); render(); });
document.querySelectorAll('[role=tab]').forEach((t) => {
  t.addEventListener('click', () => {
    filter = t.dataset.f;
    document.querySelectorAll('[role=tab]').forEach((x) => x.setAttribute('aria-selected', String(x === t)));
    render();
  });
});
render();`,
  },

  articles: {
    parts: ['チップ', 'カード', 'ページネーション'],
    h: 600,
    html: `<main class="wrap">
  <h1>記事一覧</h1>
  <div class="chips" role="group" aria-label="カテゴリ">
    <button type="button" aria-pressed="true" data-c="すべて">すべて</button>
    <button type="button" aria-pressed="false" data-c="デザイン">デザイン</button>
    <button type="button" aria-pressed="false" data-c="開発">開発</button>
  </div>
  <ul class="grid" id="grid" aria-live="polite"></ul>
  <nav aria-label="ページ送り"><ul class="pager" id="pager"></ul></nav>
</main>`,
    css: `.wrap { width: min(100%, 720px); display: grid; gap: 12px; }
h1 { margin: 0; font-size: 22px; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chips button { min-height: 36px; padding: 0 14px; border: 1.5px solid #b9bdd0; border-radius: 999px; background: #fff; font: inherit; font-size: 13px; cursor: pointer; }
.chips button[aria-pressed="true"] { background: #171a33; border-color: #171a33; color: #fff; font-weight: 700; }
.grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; }
.card { display: grid; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 14px; overflow: hidden; color: #171a33; text-decoration: none; }
.card:hover { border-color: #171a33; }
.thumb { height: 80px; }
.body { padding: 10px 12px 12px; display: grid; gap: 4px; }
.cat { font-size: 12px; font-weight: 700; color: #4a4f6e; }
.body strong { font-size: 14px; line-height: 1.5; }
.pager { display: flex; justify-content: center; gap: 6px; list-style: none; margin: 4px 0 0; padding: 0; }
.pager button { min-width: 44px; min-height: 44px; border: 1.5px solid #d5d8e3; border-radius: 10px; background: #fff; font: inherit; cursor: pointer; }
.pager button[aria-current="page"] { background: #171a33; border-color: #171a33; color: #fff; font-weight: 700; }`,
    js: `const POSTS = [
  ['デザイン', '余白で情報をまとめる', '#c4dcff'], ['開発', 'CSS Grid で作るカード一覧', '#c8f0de'],
  ['デザイン', '色は3色に絞る', '#ffd9c2'], ['開発', 'フォームのエラー表示を作る', '#e3d6ff'],
  ['デザイン', 'ボタンの文言の選び方', '#fff1b8'], ['開発', 'アクセシブルなモーダル', '#c4dcff'],
  ['デザイン', 'アイコンには文字を添える', '#c8f0de'], ['開発', 'View Transitions 入門', '#ffd9c2'],
];
const PER = 4;
let cat = 'すべて';
let page = 1;
function render() {
  const list = POSTS.filter(([c]) => cat === 'すべて' || c === cat);
  const pages = Math.max(1, Math.ceil(list.length / PER));
  page = Math.min(page, pages);
  document.getElementById('grid').innerHTML = list.slice((page - 1) * PER, page * PER).map(([c, t, color]) =>
    '<li><a class="card" href="#"><span class="thumb" style="background:' + color + '"></span>' +
    '<span class="body"><span class="cat">' + c + '</span><strong>' + t + '</strong></span></a></li>'
  ).join('');
  document.getElementById('pager').innerHTML = Array.from({ length: pages }, (_, i) =>
    '<li><button type="button" data-p="' + (i + 1) + '"' + (i + 1 === page ? ' aria-current="page"' : '') + '>' + (i + 1) + '</button></li>'
  ).join('');
}
document.querySelectorAll('.chips button').forEach((b) => {
  b.addEventListener('click', () => {
    cat = b.dataset.c;
    page = 1;
    document.querySelectorAll('.chips button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render();
  });
});
document.getElementById('pager').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) { page = Number(b.dataset.p); render(); }
});
document.getElementById('grid').addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); });
render();`,
  },

  faq: {
    parts: ['検索ボックス', 'アコーディオン', '空の状態', '主ボタン'],
    h: 580,
    html: `<main class="screen">
  <h1>よくある質問</h1>
  <form role="search" onsubmit="return false">
    <input type="search" id="q" aria-label="質問を検索" placeholder="キーワードで探す(例: 送料、返品)">
  </form>
  <p class="count" id="count" role="status"></p>
  <div class="acc" id="acc">
    <details><summary>送料はいくらですか?</summary><p>5,000円以上のご注文で無料です。それ未満は全国一律550円です。</p></details>
    <details><summary>返品はできますか?</summary><p>商品到着後14日以内なら、未使用品に限り返品できます。</p></details>
    <details><summary>支払い方法は何がありますか?</summary><p>クレジットカード、コンビニ払い、代金引換に対応しています。</p></details>
    <details><summary>届くまで何日かかりますか?</summary><p>ご注文から2〜4日でお届けします。離島は日数がかかります。</p></details>
  </div>
  <div class="empty" id="empty" hidden>
    <p>該当する質問が見つかりませんでした。別の言葉でも探してみてください。</p>
  </div>
  <section class="contact">
    <p>解決しない場合は、お問い合わせください。</p>
    <button type="button" class="btn" id="contact">お問い合わせ</button>
  </section>
</main>`,
    css: `.screen { width: min(100%, 400px); display: grid; gap: 10px; align-content: start; }
h1 { margin: 0; font-size: 22px; }
input { width: 100%; min-height: 48px; padding: 0 16px; border: 1.5px solid #b9bdd0; border-radius: 24px; font: inherit; background: #fff; }
.count { margin: 0; font-size: 13px; color: #4a4f6e; }
.acc { border-top: 1.5px solid #d5d8e3; }
details { border-bottom: 1.5px solid #d5d8e3; }
summary { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 52px; padding: 0 4px; font-weight: 700; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::after { content: "＋"; color: #4a4f6e; }
details[open] summary::after { content: "－"; }
details p { margin: 0; padding: 0 4px 14px; font-size: 14px; color: #4a4f6e; }
.empty { padding: 16px; border: 2px dashed #d5d8e3; border-radius: 12px; text-align: center; font-size: 14px; }
.empty p { margin: 0; }
.contact { margin-top: 6px; padding: 14px; border-radius: 14px; background: #fff; border: 1.5px solid #d5d8e3; text-align: center; }
.contact p { margin: 0 0 8px; font-size: 14px; }
.btn { min-height: 44px; padding: 0 20px; border: 0; border-radius: 10px; background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }`,
    js: `const q = document.getElementById('q');
const items = [...document.querySelectorAll('#acc details')];
function render() {
  const text = q.value.trim();
  let hits = 0;
  items.forEach((d) => {
    const hit = !text || d.textContent.includes(text);
    d.hidden = !hit;
    if (hit) hits += 1;
    d.open = !!text && hit; // 検索中は、当てはまる質問を開いて見せる
  });
  document.getElementById('count').textContent = text ? hits + '件の質問が見つかりました' : '';
  document.getElementById('empty').hidden = hits > 0;
}
q.addEventListener('input', render);
document.getElementById('contact').addEventListener('click', (e) => {
  e.target.textContent = 'お問い合わせフォームを開きます(デモ)';
});`,
  },
}
