// ギャラリーの参考コード(前半)。parts は使っているUI部品の名前(UI部品辞典の名前と同じ)

export const GALLERY_CODE_A = {
  login: {
    parts: ['テキストフィールド', 'パスワード入力', '主ボタン', 'ボタンの状態', 'テキストボタン', 'アラート'],
    h: 520,
    html: `<main class="screen">
  <h1>ログイン</h1>
  <p class="hint">デモ用: メールは何でも可、パスワードは demo1234</p>
  <div class="alert" id="alert" role="alert" hidden></div>
  <form id="form" novalidate>
    <div class="field">
      <label for="email">メールアドレス</label>
      <input id="email" type="email" autocomplete="email" aria-describedby="email-err">
      <p class="err" id="email-err"></p>
    </div>
    <div class="field">
      <label for="pw">パスワード</label>
      <div class="pw">
        <input id="pw" type="password" autocomplete="current-password" aria-describedby="pw-err">
        <button type="button" id="show" aria-pressed="false">表示</button>
      </div>
      <p class="err" id="pw-err"></p>
    </div>
    <button type="submit" class="btn" id="submit">ログイン</button>
  </form>
  <button type="button" class="text-btn">パスワードを忘れた場合</button>
</main>`,
    css: `.screen { width: min(100%, 360px); display: grid; gap: 12px; }
h1 { margin: 0; font-size: 24px; }
.hint { margin: 0; font-size: 12px; color: #4a4f6e; }
.alert { padding: 10px 14px; border-radius: 10px; background: #fdebe8; border: 1.5px solid #f0a79d; font-size: 14px; }
.alert.ok { background: #e5f6ef; border-color: #8fd3b8; }
form { display: grid; gap: 14px; }
.field { display: grid; gap: 6px; }
label { font-size: 14px; font-weight: 700; }
input { min-height: 48px; padding: 0 14px; border: 1.5px solid #b9bdd0; border-radius: 10px; font: inherit; background: #fff; }
input[aria-invalid="true"] { border-color: #c4221b; }
input:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }
.pw { display: flex; border: 1.5px solid #b9bdd0; border-radius: 10px; background: #fff; overflow: hidden; }
.pw:focus-within { outline: 3px solid #2e5bff; outline-offset: 1px; }
.pw input { flex: 1; min-width: 0; border: 0; outline: none; }
.pw button { min-width: 64px; border: 0; border-left: 1.5px solid #d5d8e3; background: #f3f4f8; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }
.err { margin: 0; min-height: 0; font-size: 13px; font-weight: 700; color: #c4221b; }
.btn { min-height: 48px; border: 0; border-radius: 10px; background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.btn:disabled { opacity: 0.7; cursor: progress; }
.text-btn { justify-self: center; min-height: 44px; border: 0; background: none; color: #2e5bff; font: inherit; font-weight: 700; cursor: pointer; }`,
    js: `const form = document.getElementById('form');
const email = document.getElementById('email');
const pw = document.getElementById('pw');
const alertBox = document.getElementById('alert');
const submit = document.getElementById('submit');
function setError(input, msg) {
  input.setAttribute('aria-invalid', String(!!msg));
  document.getElementById(input.getAttribute('aria-describedby')).textContent = msg;
}
document.getElementById('show').addEventListener('click', (e) => {
  const show = pw.type === 'password';
  pw.type = show ? 'text' : 'password';
  e.target.textContent = show ? '隠す' : '表示';
  e.target.setAttribute('aria-pressed', String(show));
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alertBox.hidden = true;
  const okMail = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email.value);
  setError(email, okMail ? '' : 'メールアドレスの形式で入力してください(例: you@example.com)');
  setError(pw, pw.value ? '' : 'パスワードを入力してください');
  if (!okMail || !pw.value) return;
  submit.disabled = true;
  submit.textContent = 'ログイン中…';
  setTimeout(() => {
    submit.disabled = false;
    submit.textContent = 'ログイン';
    alertBox.hidden = false;
    if (pw.value === 'demo1234') {
      alertBox.className = 'alert ok';
      alertBox.textContent = 'ログインしました。';
    } else {
      alertBox.className = 'alert';
      alertBox.textContent = 'メールアドレスかパスワードが違います。入力内容を確かめてください。';
    }
  }, 900);
});`,
  },

  pricing: {
    parts: ['セグメントコントロール', 'カード', 'バッジ', '主ボタン', '副ボタン'],
    h: 560,
    html: `<main class="wrap">
  <h1>料金プラン</h1>
  <div class="seg" role="group" aria-label="支払い方法">
    <button type="button" aria-pressed="true" data-cycle="m">月払い</button>
    <button type="button" aria-pressed="false" data-cycle="y">年払い(2か月分お得)</button>
  </div>
  <div class="plans">
    <article class="plan">
      <h2>フリー</h2>
      <p class="price"><span data-m="0" data-y="0">0</span>円<small class="unit">/月</small></p>
      <ul><li>プロジェクト3件まで</li><li>コメント機能</li></ul>
      <button type="button" class="btn-outline" data-plan="フリー">無料で始める</button>
    </article>
    <article class="plan is-pick">
      <span class="badge">おすすめ</span>
      <h2>スタンダード</h2>
      <p class="price"><span data-m="980" data-y="9,800">980</span>円<small class="unit">/月</small></p>
      <ul><li>プロジェクト無制限</li><li>コメント機能</li><li>ファイル共有 50GB</li></ul>
      <button type="button" class="btn" data-plan="スタンダード">このプランにする</button>
    </article>
    <article class="plan">
      <h2>チーム</h2>
      <p class="price"><span data-m="2,480" data-y="24,800">2,480</span>円<small class="unit">/月</small></p>
      <ul><li>プロジェクト無制限</li><li>メンバー管理</li><li>ファイル共有 1TB</li></ul>
      <button type="button" class="btn-outline" data-plan="チーム">このプランにする</button>
    </article>
  </div>
  <p class="msg" role="status"></p>
</main>`,
    css: `.wrap { width: min(100%, 720px); display: grid; gap: 14px; justify-items: center; }
h1 { margin: 0; font-size: 24px; }
.seg { display: inline-flex; padding: 4px; gap: 4px; background: #e6e8f0; border-radius: 12px; }
.seg button { min-height: 40px; padding: 0 14px; border: 0; border-radius: 9px; background: none; color: #4a4f6e; font: inherit; font-weight: 700; cursor: pointer; }
.seg button[aria-pressed="true"] { background: #fff; color: #171a33; box-shadow: 0 1px 3px rgba(23, 26, 51, 0.25); }
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; width: 100%; }
.plan { position: relative; display: grid; gap: 8px; align-content: start; padding: 18px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 16px; }
.plan.is-pick { border: 2.5px solid #0f9d77; }
.badge { position: absolute; top: -12px; left: 16px; padding: 2px 10px; border-radius: 999px; background: #0f9d77; color: #fff; font-size: 12px; font-weight: 700; }
h2 { margin: 0; font-size: 16px; }
.price { margin: 0; font-size: 28px; font-weight: 800; font-variant-numeric: tabular-nums; }
.unit { font-size: 13px; font-weight: 400; color: #4a4f6e; }
ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 4px; font-size: 14px; min-height: 84px; }
li::before { content: "✓ "; color: #0f9d77; font-weight: 700; }
.btn, .btn-outline { min-height: 44px; border-radius: 10px; font: inherit; font-weight: 700; cursor: pointer; }
.btn { border: 0; background: #0f9d77; color: #fff; }
.btn-outline { border: 2px solid #171a33; background: #fff; }
.msg { margin: 0; min-height: 1.6em; font-weight: 700; color: #0f9d77; }`,
    js: `const segs = document.querySelectorAll('.seg button');
segs.forEach((b) => {
  b.addEventListener('click', () => {
    segs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const c = b.dataset.cycle;
    document.querySelectorAll('.price span').forEach((s) => { s.textContent = s.dataset[c]; });
    document.querySelectorAll('.unit').forEach((u) => { u.textContent = c === 'm' ? '/月' : '/年'; });
  });
});
document.querySelectorAll('[data-plan]').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelector('.msg').textContent = '「' + b.dataset.plan + '」プランを選びました';
  });
});`,
  },

  dashboard: {
    parts: ['セグメントコントロール', 'カード', 'バッジ', 'テーブル(並べ替え付き)'],
    h: 560,
    html: `<main class="dash">
  <header class="top">
    <h1>売上ダッシュボード</h1>
    <div class="seg" role="group" aria-label="期間">
      <button type="button" aria-pressed="false" data-p="week">週</button>
      <button type="button" aria-pressed="true" data-p="month">月</button>
      <button type="button" aria-pressed="false" data-p="year">年</button>
    </div>
  </header>
  <section class="stats" id="stats" aria-live="polite"></section>
  <section class="chart" aria-label="売上の推移">
    <div class="bars" id="bars"></div>
  </section>
  <table>
    <caption>売れている商品</caption>
    <thead><tr><th>商品</th><th class="num">売上(円)</th></tr></thead>
    <tbody id="rows"></tbody>
  </table>
</main>`,
    css: `.dash { width: min(100%, 720px); display: grid; gap: 14px; }
.top { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
h1 { margin: 0; font-size: 20px; }
.seg { display: inline-flex; padding: 4px; gap: 4px; background: #e6e8f0; border-radius: 12px; }
.seg button { min-width: 48px; min-height: 36px; border: 0; border-radius: 9px; background: none; color: #4a4f6e; font: inherit; font-weight: 700; cursor: pointer; }
.seg button[aria-pressed="true"] { background: #fff; color: #171a33; box-shadow: 0 1px 3px rgba(23, 26, 51, 0.25); }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; }
.stat { padding: 14px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px; display: grid; gap: 2px; }
.stat:first-child { border-color: #7b4dff; }
.stat span { font-size: 13px; color: #4a4f6e; }
.stat strong { font-size: 24px; font-variant-numeric: tabular-nums; }
.delta { justify-self: start; padding: 0 8px; border-radius: 999px; font-size: 12px; font-weight: 700; }
.up { background: #e5f6ef; color: #0b7a5a; }
.down { background: #fdebe8; color: #c4221b; }
.chart { padding: 14px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px; }
.bars { display: flex; align-items: flex-end; gap: 6px; height: 110px; }
.bars i { flex: 1; border-radius: 4px 4px 0 0; background: #c9bdfa; }
.bars i:last-child { background: #7b4dff; }
table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; font-size: 14px; }
caption { text-align: left; font-weight: 700; margin-bottom: 6px; }
th, td { padding: 8px 12px; border-bottom: 1.5px solid #e6e8f0; text-align: left; }
th { font-size: 13px; color: #4a4f6e; }
.num { text-align: right; font-variant-numeric: tabular-nums; }`,
    js: `const DATA = {
  week: { stats: [['売上', '¥312,000', +4], ['注文数', '128件', +2], ['平均単価', '¥2,437', +1]], bars: [40, 55, 48, 62, 58, 70, 66], top: [['ノート', 82000], ['ペン', 64000], ['手帳', 51000]] },
  month: { stats: [['売上', '¥1,240,000', +8], ['注文数', '512件', +5], ['平均単価', '¥2,421', -3]], bars: [30, 48, 38, 62, 54, 78, 70, 84], top: [['手帳', 320000], ['ノート', 288000], ['ペン', 190000]] },
  year: { stats: [['売上', '¥14,800,000', +12], ['注文数', '6,104件', +9], ['平均単価', '¥2,424', +2]], bars: [50, 52, 60, 58, 66, 72, 70, 76, 80, 78, 88, 96], top: [['手帳', 4100000], ['ノート', 3520000], ['ペン', 2290000]] },
};
function render(p) {
  const d = DATA[p];
  document.getElementById('stats').innerHTML = d.stats.map(([label, value, delta]) =>
    '<div class="stat"><span>' + label + '</span><strong>' + value + '</strong>' +
    '<em class="delta ' + (delta >= 0 ? 'up' : 'down') + '">前期比 ' + (delta >= 0 ? '+' : '') + delta + '%</em></div>'
  ).join('');
  document.getElementById('bars').innerHTML = d.bars.map((h) => '<i style="height:' + h + '%"></i>').join('');
  document.getElementById('rows').innerHTML = d.top.map(([name, v]) =>
    '<tr><td>' + name + '</td><td class="num">' + v.toLocaleString('ja-JP') + '</td></tr>'
  ).join('');
}
document.querySelectorAll('.seg button').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render(b.dataset.p);
  });
});
render('month');`,
  },

  onboarding: {
    parts: ['カルーセル', '主ボタン', 'テキストボタン'],
    h: 520,
    html: `<main class="phone">
  <button type="button" class="skip" id="skip">スキップ</button>
  <section class="slide" id="slide" aria-live="polite">
    <div class="art" id="art"></div>
    <h1 id="title"></h1>
    <p id="text"></p>
  </section>
  <div class="dots" id="dots" aria-hidden="true"><i></i><i></i><i></i></div>
  <p class="step" id="step"></p>
  <button type="button" class="btn" id="next">次へ</button>
</main>`,
    css: `.phone { width: min(100%, 340px); min-height: 460px; display: grid; grid-template-rows: auto 1fr auto auto auto; gap: 10px; padding: 16px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 28px; text-align: center; }
.skip { justify-self: end; min-height: 40px; border: 0; background: none; color: #4a4f6e; font: inherit; font-weight: 700; cursor: pointer; }
.slide { display: grid; align-content: center; justify-items: center; gap: 10px; }
.art { width: 120px; height: 120px; border-radius: 40% 60% 55% 45%; transition: background 0.3s; }
h1 { margin: 0; font-size: 20px; }
.slide p { margin: 0; color: #4a4f6e; font-size: 14px; }
.dots { display: flex; justify-content: center; gap: 6px; }
.dots i { width: 8px; height: 8px; border-radius: 50%; background: #d5d8e3; }
.dots i.on { width: 22px; border-radius: 4px; background: #ff7a1a; }
.step { margin: 0; font-size: 12px; color: #4a4f6e; }
.btn { min-height: 48px; border: 0; border-radius: 12px; background: #ff7a1a; color: #171a33; font: inherit; font-weight: 700; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .art { transition: none; } }`,
    js: `const SLIDES = [
  ['#ffb37a', '予定をひとまとめに', '授業もバイトも、1つのカレンダーで見られます。'],
  ['#ffd84a', '忘れる前にお知らせ', '始まる30分前に、通知でお知らせします。'],
  ['#8fd3b8', 'さっそく始めましょう', '最初の予定を1つ追加してみてください。'],
];
let i = 0;
const next = document.getElementById('next');
function render() {
  const [color, title, text] = SLIDES[i];
  document.getElementById('art').style.background = color;
  document.getElementById('title').textContent = title;
  document.getElementById('text').textContent = text;
  document.getElementById('step').textContent = (i + 1) + ' / ' + SLIDES.length;
  document.querySelectorAll('#dots i').forEach((d, j) => d.classList.toggle('on', j === i));
  next.textContent = i === SLIDES.length - 1 ? 'はじめる' : '次へ';
}
function finish() {
  document.querySelector('.slide').innerHTML = '<h1>ホーム画面</h1><p>ここからアプリを使えます(デモ)</p>';
  next.textContent = '最初から見る';
  i = -1;
}
next.addEventListener('click', () => {
  if (i === -1) { i = 0; document.querySelector('.slide').innerHTML = '<div class="art" id="art"></div><h1 id="title"></h1><p id="text"></p>'; render(); return; }
  if (i === SLIDES.length - 1) { finish(); return; }
  i += 1;
  render();
});
document.getElementById('skip').addEventListener('click', finish);
render();`,
  },

  empty: {
    parts: ['空の状態', '主ボタン', 'フローティングアクションボタン', 'トースト'],
    h: 500,
    html: `<main class="phone">
  <header><h1>メモ</h1></header>
  <div class="empty" id="empty">
    <div class="ill" aria-hidden="true"></div>
    <h2>まだメモがありません</h2>
    <p>思いついたことを書き留めると、ここに一覧で表示されます。</p>
    <button type="button" class="btn" data-add>最初のメモを作る</button>
  </div>
  <ul class="list" id="list" hidden></ul>
  <button type="button" class="fab" data-add aria-label="メモを追加" hidden>＋</button>
  <div class="toast-area" role="status" aria-live="polite"></div>
</main>`,
    css: `.phone { position: relative; width: min(100%, 340px); height: 440px; display: flex; flex-direction: column; padding: 16px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 28px; overflow: hidden; }
h1 { margin: 0 0 12px; font-size: 20px; }
.empty { flex: 1; display: grid; align-content: center; justify-items: center; gap: 8px; text-align: center; }
.ill { width: 64px; height: 50px; border: 3px solid #e4245e; border-radius: 10px; position: relative; opacity: 0.7; }
.ill::after { content: ""; position: absolute; left: 12px; right: 12px; top: 14px; height: 3px; background: #e4245e; box-shadow: 0 9px 0 #e4245e; }
h2 { margin: 4px 0 0; font-size: 17px; }
.empty p { margin: 0; font-size: 14px; color: #4a4f6e; }
.btn { min-height: 44px; padding: 0 18px; margin-top: 4px; border: 0; border-radius: 10px; background: #e4245e; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list li { padding: 12px 14px; border: 1.5px solid #d5d8e3; border-radius: 12px; font-size: 14px; }
.fab { position: absolute; right: 16px; bottom: 16px; width: 56px; height: 56px; border: 0; border-radius: 50%; background: #e4245e; color: #fff; font-size: 28px; cursor: pointer; box-shadow: 0 6px 16px rgba(23, 26, 51, 0.3); }
.toast-area { position: absolute; left: 16px; right: 84px; bottom: 20px; }
.toast { padding: 10px 14px; border-radius: 10px; background: #171a33; color: #fff; font-size: 13px; }`,
    js: `let n = 0;
const list = document.getElementById('list');
const area = document.querySelector('.toast-area');
document.querySelectorAll('[data-add]').forEach((b) => {
  b.addEventListener('click', () => {
    n += 1;
    document.getElementById('empty').hidden = true;
    list.hidden = false;
    document.querySelector('.fab').hidden = false;
    const li = document.createElement('li');
    li.textContent = 'メモ ' + n + '(いま作成)';
    list.prepend(li);
    area.innerHTML = '<div class="toast">メモを作成しました</div>';
    setTimeout(() => { area.innerHTML = ''; }, 2500);
  });
});`,
  },

  toast: {
    parts: ['テキストフィールド', 'テキストエリア', 'ボタンの状態', 'トースト'],
    h: 500,
    html: `<main class="screen">
  <h1>プロフィール</h1>
  <form id="form">
    <div class="field">
      <label for="name">表示名</label>
      <input id="name" value="たなか">
    </div>
    <div class="field">
      <label for="bio">自己紹介</label>
      <textarea id="bio" rows="3">Webデザインを勉強中です。</textarea>
    </div>
    <button type="submit" class="btn" id="save">保存する</button>
  </form>
  <div class="toasts" role="status" aria-live="polite"></div>
</main>`,
    css: `.screen { width: min(100%, 360px); display: grid; gap: 14px; }
h1 { margin: 0; font-size: 22px; }
form { display: grid; gap: 14px; }
.field { display: grid; gap: 6px; }
label { font-size: 14px; font-weight: 700; }
input, textarea { padding: 10px 14px; border: 1.5px solid #b9bdd0; border-radius: 10px; font: inherit; background: #fff; }
input { min-height: 48px; }
.btn { min-height: 48px; border: 0; border-radius: 10px; background: #171a33; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.btn:disabled { opacity: 0.7; cursor: progress; }
.toasts { position: fixed; left: 0; right: 0; bottom: 16px; display: grid; justify-items: center; }
.toast { display: flex; align-items: center; gap: 16px; padding: 10px 12px 10px 16px; border-radius: 10px; background: #171a33; color: #fff; font-size: 14px; animation: in 0.2s ease-out; }
.toast button { min-height: 32px; border: 0; background: none; color: #ffd84a; font: inherit; font-weight: 700; cursor: pointer; }
@keyframes in { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .toast { animation: none; } }`,
    js: `const form = document.getElementById('form');
const save = document.getElementById('save');
const name = document.getElementById('name');
const bio = document.getElementById('bio');
const area = document.querySelector('.toasts');
let saved = { name: name.value, bio: bio.value };
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const before = saved;
  save.disabled = true;
  save.textContent = '保存中…';
  setTimeout(() => {
    saved = { name: name.value, bio: bio.value };
    save.disabled = false;
    save.textContent = '保存する';
    area.innerHTML = '<div class="toast"><span>保存しました</span><button type="button">元に戻す</button></div>';
    const t = area.firstElementChild;
    t.querySelector('button').addEventListener('click', () => {
      name.value = before.name;
      bio.value = before.bio;
      saved = before;
      area.innerHTML = '<div class="toast"><span>元に戻しました</span></div>';
      setTimeout(() => { area.innerHTML = ''; }, 2000);
    });
    setTimeout(() => { if (area.firstElementChild === t) area.innerHTML = ''; }, 5000);
  }, 700);
});`,
  },

  search: {
    parts: ['検索ボックス', 'チップ', 'カード', '空の状態'],
    h: 540,
    html: `<main class="screen">
  <form class="search" role="search" onsubmit="return false">
    <input type="search" id="q" aria-label="宿を探す" placeholder="エリアや宿の名前で探す">
  </form>
  <div class="chips" role="group" aria-label="絞り込み">
    <button type="button" aria-pressed="false" data-f="station">駅近</button>
    <button type="button" aria-pressed="false" data-f="cheap">1万円以下</button>
    <button type="button" aria-pressed="false" data-f="bath">大浴場あり</button>
  </div>
  <p class="count" id="count" role="status"></p>
  <ul class="results" id="results"></ul>
  <div class="empty" id="empty" hidden>
    <p><strong>条件に合う宿がありません</strong><br>絞り込みを減らすと、見つかるかもしれません。</p>
    <button type="button" class="btn" id="reset">条件をリセット</button>
  </div>
</main>`,
    css: `.screen { width: min(100%, 380px); display: grid; gap: 10px; align-content: start; }
.search input { width: 100%; min-height: 48px; padding: 0 16px; border: 1.5px solid #b9bdd0; border-radius: 24px; font: inherit; background: #fff; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chips button { min-height: 36px; padding: 0 14px; border: 1.5px solid #b9bdd0; border-radius: 999px; background: #fff; font: inherit; font-size: 13px; cursor: pointer; }
.chips button[aria-pressed="true"] { background: #0090d8; border-color: #0090d8; color: #fff; font-weight: 700; }
.chips button[aria-pressed="true"]::before { content: "✓ "; }
.count { margin: 0; font-size: 13px; color: #4a4f6e; }
.results { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.results li { display: grid; grid-template-columns: 64px 1fr; gap: 12px; padding: 10px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px; }
.thumb { height: 64px; border-radius: 8px; background: #bfe3f5; }
.results strong { display: block; }
.results small { color: #4a4f6e; }
.empty { padding: 16px; border: 2px dashed #d5d8e3; border-radius: 12px; text-align: center; }
.empty p { margin: 0 0 10px; font-size: 14px; }
.btn { min-height: 40px; padding: 0 16px; border: 2px solid #171a33; border-radius: 10px; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }`,
    js: `const HOTELS = [
  { name: '駅前ホテル札幌', area: '札幌', price: 8200, station: true, bath: false },
  { name: '湯の川温泉 宿', area: '函館', price: 14500, station: false, bath: true },
  { name: 'シティイン小樽', area: '小樽', price: 9800, station: true, bath: true },
  { name: '森のロッジ', area: '旭川', price: 12000, station: false, bath: true },
];
const q = document.getElementById('q');
const filters = new Set();
function render() {
  const text = q.value.trim();
  const hits = HOTELS.filter((h) =>
    (!text || h.name.includes(text) || h.area.includes(text)) &&
    (!filters.has('station') || h.station) &&
    (!filters.has('cheap') || h.price <= 10000) &&
    (!filters.has('bath') || h.bath));
  document.getElementById('count').textContent = hits.length + '件の宿';
  document.getElementById('results').innerHTML = hits.map((h) =>
    '<li><span class="thumb"></span><span><strong>' + h.name + '</strong><small>' + h.area + '・1泊 ' + h.price.toLocaleString('ja-JP') + '円〜</small></span></li>'
  ).join('');
  document.getElementById('empty').hidden = hits.length > 0;
}
q.addEventListener('input', render);
document.querySelectorAll('.chips button').forEach((b) => {
  b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    on ? filters.add(b.dataset.f) : filters.delete(b.dataset.f);
    render();
  });
});
document.getElementById('reset').addEventListener('click', () => {
  q.value = '';
  filters.clear();
  document.querySelectorAll('.chips button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  render();
});
render();`,
  },

  steps: {
    parts: ['ステッパー', 'テキストフィールド', 'セレクトボックス', 'チェックボックスとラジオボタン', '主ボタン', '副ボタン'],
    h: 560,
    html: `<main class="screen">
  <ol class="steps" id="steps" aria-label="購入の手順">
    <li>お届け先</li><li>支払い</li><li>確認</li>
  </ol>
  <form id="form" novalidate>
    <section data-step="0">
      <h1>お届け先</h1>
      <div class="field"><label for="name">お名前</label><input id="name" autocomplete="name"></div>
      <div class="field">
        <label for="pref">都道府県</label>
        <select id="pref"><option>北海道</option><option>東京都</option><option>大阪府</option><option>福岡県</option></select>
      </div>
    </section>
    <section data-step="1" hidden>
      <h1>支払い方法</h1>
      <fieldset>
        <legend class="sr">支払い方法</legend>
        <label class="opt"><input type="radio" name="pay" value="クレジットカード" checked> クレジットカード</label>
        <label class="opt"><input type="radio" name="pay" value="コンビニ払い"> コンビニ払い</label>
        <label class="opt"><input type="radio" name="pay" value="代金引換"> 代金引換</label>
      </fieldset>
    </section>
    <section data-step="2" hidden>
      <h1>確認</h1>
      <dl class="sum" id="sum"></dl>
    </section>
    <p class="err" id="err" role="alert"></p>
    <div class="actions">
      <button type="button" class="btn-outline" id="back" hidden>戻る</button>
      <button type="submit" class="btn" id="next">次へ進む</button>
    </div>
  </form>
</main>`,
    css: `.screen { width: min(100%, 380px); display: grid; gap: 16px; }
.steps { display: flex; gap: 6px; list-style: none; margin: 0; padding: 0; counter-reset: s; }
.steps li { flex: 1; counter-increment: s; display: grid; gap: 4px; justify-items: center; font-size: 12px; color: #4a4f6e; }
.steps li::before { content: counter(s); display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; border: 2px solid #b9bdd0; background: #fff; font-weight: 700; }
.steps li.done::before { content: "✓"; background: #0b7a5a; border-color: #0b7a5a; color: #fff; }
.steps li.now { color: #171a33; font-weight: 700; }
.steps li.now::before { border-color: #c4488a; color: #c4488a; }
form { display: grid; gap: 12px; }
section { display: grid; gap: 12px; }
h1 { margin: 0; font-size: 20px; }
.field { display: grid; gap: 6px; }
label { font-size: 14px; font-weight: 700; }
input:not([type="radio"]), select { min-height: 48px; padding: 0 14px; border: 1.5px solid #b9bdd0; border-radius: 10px; font: inherit; background: #fff; }
fieldset { border: 0; margin: 0; padding: 0; display: grid; gap: 6px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.opt { display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 14px; border: 1.5px solid #d5d8e3; border-radius: 10px; background: #fff; font-weight: 400; cursor: pointer; }
.opt:has(input:checked) { border-color: #c4488a; background: #fbeef5; }
.opt input { width: 20px; height: 20px; accent-color: #c4488a; }
.sum { margin: 0; display: grid; grid-template-columns: 6em 1fr; gap: 8px; padding: 14px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px; font-size: 14px; }
.sum dt { color: #4a4f6e; }
.sum dd { margin: 0; font-weight: 700; }
.err { margin: 0; min-height: 0; font-size: 13px; font-weight: 700; color: #c4221b; }
.actions { display: flex; gap: 8px; }
.btn, .btn-outline { flex: 1; min-height: 48px; border-radius: 10px; font: inherit; font-weight: 700; cursor: pointer; }
.btn { border: 0; background: #c4488a; color: #fff; }
.btn-outline { border: 2px solid #171a33; background: #fff; }`,
    js: `let step = 0;
const sections = document.querySelectorAll('[data-step]');
const steps = document.querySelectorAll('#steps li');
const next = document.getElementById('next');
const back = document.getElementById('back');
const err = document.getElementById('err');
function render() {
  sections.forEach((s, i) => { s.hidden = i !== step; });
  steps.forEach((li, i) => {
    li.className = i < step ? 'done' : i === step ? 'now' : '';
    if (i === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  back.hidden = step === 0;
  next.textContent = step === 2 ? '注文を確定する' : '次へ進む';
  if (step === 2) {
    document.getElementById('sum').innerHTML =
      '<dt>お名前</dt><dd>' + document.getElementById('name').value + '</dd>' +
      '<dt>お届け先</dt><dd>' + document.getElementById('pref').value + '</dd>' +
      '<dt>支払い</dt><dd>' + document.querySelector('[name=pay]:checked').value + '</dd>';
  }
}
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  err.textContent = '';
  if (step === 0 && !document.getElementById('name').value.trim()) {
    err.textContent = 'お名前を入力してください';
    document.getElementById('name').focus();
    return;
  }
  if (step === 2) {
    document.getElementById('form').innerHTML = '<h1>ご注文ありがとうございました</h1><p>確認のメールを送りました(デモ)。</p>';
    steps.forEach((li) => { li.className = 'done'; });
    return;
  }
  step += 1;
  render();
});
back.addEventListener('click', () => { step -= 1; err.textContent = ''; render(); });
render();`,
  },
}
