// アニメーションページのデータ。html / css / js は、そのまま iframe で動かしている。

export const MOTION_CATS = ['表示と非表示', '操作への反応', '読み込み中', 'スクロールと画面遷移']

// プレイグラウンドで選べるイージング
export const EASINGS = [
  { id: 'linear', name: '等速(linear)', css: 'linear', bez: [0, 0, 1, 1], note: '最初から最後まで同じ速さ。機械的に見えるため、UIでは進捗表示など以外ではあまり使いません。' },
  { id: 'ease-out', name: '減速(ease-out)', css: 'cubic-bezier(0, 0, 0.2, 1)', bez: [0, 0, 0.2, 1], note: '速く動き出して、ゆっくり止まる。画面に入ってくる要素に向きます。' },
  { id: 'ease-in', name: '加速(ease-in)', css: 'cubic-bezier(0.4, 0, 1, 1)', bez: [0.4, 0, 1, 1], note: 'ゆっくり動き出して、速く去る。画面から出ていく要素に向きます。' },
  { id: 'standard', name: '標準(ease-in-out)', css: 'cubic-bezier(0.4, 0, 0.2, 1)', bez: [0.4, 0, 0.2, 1], note: '加速して減速する。画面内での移動や、大きさの変化に向きます。' },
  { id: 'spring', name: '弾む(オーバーシュート)', css: 'cubic-bezier(0.34, 1.56, 0.64, 1)', bez: [0.34, 1.56, 0.64, 1], note: '目標を少し行き過ぎてから戻る。楽しさを出せますが、多用すると落ち着きません。' },
]

const REDUCE = `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
}`

export const MOTIONS = [
  /* ---------------- 表示と非表示 ---------------- */
  {
    id: 'fade',
    cat: '表示と非表示',
    name: 'フェード',
    en: 'Fade in / Fade out',
    alias: ['フェードイン', 'フェードアウト', 'ふわっと表示', '透明度アニメーション'],
    desc: '透明度を変えて、じわっと現れたり消えたりする動き。',
    when: 'もっとも控えめな表示の切り替え。位置が変わらないので、どこに出たか迷わせません。',
    dur: '150〜250ms', ease: '出るとき ease-out、消えるとき ease-in',
    h: 220,
    html: `<div class="demo">
  <button type="button" class="btn" aria-expanded="true" aria-controls="box">隠す</button>
  <div class="box" id="box">お知らせ: 新しいコメントがあります</div>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 16px; }
.btn { min-height: 44px; padding: 0 18px; border: 0; border-radius: 10px; background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.box {
  padding: 14px 18px; border-radius: 12px; background: #fff; border: 1.5px solid #d5d8e3;
  opacity: 1; visibility: visible;
  transition: opacity 225ms cubic-bezier(0, 0, 0.2, 1), visibility 0s;
}
.box.is-hidden {
  opacity: 0; visibility: hidden;
  /* 消えるときは加速、消え終わってから visibility を切り替える */
  transition: opacity 195ms cubic-bezier(0.4, 0, 1, 1), visibility 0s 195ms;
}
${REDUCE}`,
    js: `const btn = document.querySelector('.btn');
const box = document.getElementById('box');
btn.addEventListener('click', () => {
  const hidden = box.classList.toggle('is-hidden');
  btn.textContent = hidden ? '表示する' : '隠す';
  btn.setAttribute('aria-expanded', String(!hidden));
});`,
  },
  {
    id: 'slide',
    cat: '表示と非表示',
    name: 'スライドイン',
    en: 'Slide in / Slide out',
    alias: ['スライド', 'せり上がる', '下から出る', '横から出る'],
    desc: '画面の外や近くから、すべり込むように現れる動き。',
    when: 'パネルやシートなど、「どこから来て、どこへ戻るか」を伝えたいとき。出てくる方向と、しまわれる方向をそろえます。',
    dur: '入る 225ms / 出る 195ms', ease: '入る ease-out、出る ease-in',
    h: 260,
    html: `<div class="stage">
  <button type="button" class="btn" aria-expanded="false" aria-controls="sheet">パネルを出す</button>
  <div class="sheet" id="sheet" aria-hidden="true">
    <strong>下から出てくるパネル</strong>
    <p>もう一度押すと、下へ戻ります。</p>
  </div>
</div>`,
    css: `body { padding: 0; }
.stage { position: relative; width: 100%; height: 100vh; overflow: hidden; display: grid; place-items: start center; padding-top: 24px; }
.btn { min-height: 44px; padding: 0 18px; border: 0; border-radius: 10px; background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.sheet {
  position: absolute; left: 12px; right: 12px; bottom: 0;
  padding: 16px 18px; background: #fff; border-radius: 16px 16px 0 0;
  box-shadow: 0 -6px 20px rgba(23, 26, 51, 0.15);
  transform: translateY(110%);
  transition: transform 195ms cubic-bezier(0.4, 0, 1, 1);
}
.sheet p { margin: 4px 0 0; font-size: 14px; color: #4a4f6e; }
.sheet.is-open { transform: translateY(0); transition: transform 225ms cubic-bezier(0, 0, 0.2, 1); }
${REDUCE}`,
    js: `const btn = document.querySelector('.btn');
const sheet = document.getElementById('sheet');
btn.addEventListener('click', () => {
  const open = sheet.classList.toggle('is-open');
  sheet.setAttribute('aria-hidden', String(!open));
  btn.setAttribute('aria-expanded', String(open));
  btn.textContent = open ? 'パネルをしまう' : 'パネルを出す';
});`,
  },
  {
    id: 'pop',
    cat: '表示と非表示',
    name: 'ポップ(拡大して出る)',
    en: 'Scale / Pop in',
    alias: ['ポップイン', 'ズームイン', 'スケール', '弾む表示'],
    desc: '少し小さい状態から、ぽんと大きくなって現れる動き。',
    when: 'ダイアログや達成の表示など、注目してほしい瞬間に。大きさの変化は90%→100%程度の小さな幅にとどめます。',
    dur: '200〜300ms', ease: '弾む(オーバーシュート)か ease-out',
    h: 240,
    html: `<div class="demo">
  <button type="button" class="btn">もう一度再生</button>
  <div class="card" id="card" role="status">🎉 レベル3になりました</div>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 18px; }
.btn { min-height: 44px; padding: 0 18px; border: 2px solid #171a33; border-radius: 10px; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.card {
  padding: 18px 24px; border-radius: 16px; background: #171a33; color: #fff; font-weight: 700;
  animation: pop 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes pop {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
${REDUCE}`,
    js: `const card = document.getElementById('card');
document.querySelector('.btn').addEventListener('click', () => {
  // アニメーションを最初から再生し直す
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = '';
});`,
  },
  {
    id: 'expand',
    cat: '表示と非表示',
    name: '高さの開閉',
    en: 'Expand / Collapse',
    alias: ['アコーディオンの動き', '折りたたみアニメーション', 'スライドダウン', '開閉'],
    desc: '内容の高さに合わせて、なめらかに開いたり閉じたりする動き。',
    when: 'アコーディオンや「続きを読む」に。急に下の内容が押し下げられないよう、短い時間で動かします。',
    dur: '200〜250ms', ease: '標準(ease-in-out)',
    h: 260,
    html: `<div class="acc">
  <button type="button" class="head" aria-expanded="false" aria-controls="body">
    送料はいくらですか?<span aria-hidden="true">＋</span>
  </button>
  <div class="body" id="body">
    <div class="inner">
      <p>5,000円以上のご注文で無料です。それ未満の場合は、全国一律550円です。離島など一部地域は別料金になります。</p>
    </div>
  </div>
</div>`,
    css: `body { place-items: start center; padding-top: 24px; }
.acc { width: 300px; border: 1.5px solid #d5d8e3; border-radius: 12px; background: #fff; overflow: hidden; }
.head {
  display: flex; justify-content: space-between; align-items: center; width: 100%;
  min-height: 52px; padding: 0 16px; border: 0; background: none; font: inherit; font-weight: 700; cursor: pointer; text-align: left;
}
.head span { transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1); }
.head[aria-expanded="true"] span { transform: rotate(45deg); }
/* 0fr → 1fr で、中身の高さぴったりに開く */
.body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 250ms cubic-bezier(0.4, 0, 0.2, 1); }
.body.is-open { grid-template-rows: 1fr; }
.inner { overflow: hidden; }
.inner p { margin: 0; padding: 0 16px 16px; font-size: 14px; color: #4a4f6e; }
${REDUCE}`,
    js: `const head = document.querySelector('.head');
const body = document.getElementById('body');
head.addEventListener('click', () => {
  const open = body.classList.toggle('is-open');
  head.setAttribute('aria-expanded', String(open));
});`,
  },
  {
    id: 'stagger',
    cat: '表示と非表示',
    name: '順番に表示',
    en: 'Staggered animation',
    alias: ['スタッガー', '時間差アニメーション', '連続表示', 'ずらして表示'],
    desc: '一覧の項目を、少しずつ時間をずらして順に表示する動き。',
    when: '一覧を最初に表示するとき。ずらす間隔は短くし、全体が長く待たされないようにします。',
    dur: '1項目 200ms、間隔 40〜60ms', ease: 'ease-out',
    h: 300,
    html: `<div class="box">
  <button type="button" class="btn">もう一度再生</button>
  <ul class="list" id="list">
    <li>受信トレイ</li>
    <li>スター付き</li>
    <li>送信済み</li>
    <li>下書き</li>
    <li>ゴミ箱</li>
  </ul>
</div>`,
    css: `body { place-items: start center; padding-top: 20px; }
.box { width: 260px; display: grid; gap: 12px; }
.btn { min-height: 40px; border: 2px solid #171a33; border-radius: 10px; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.list li {
  padding: 8px 12px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 8px;
  animation: rise 200ms cubic-bezier(0, 0, 0.2, 1) both;
  animation-delay: calc(var(--i) * 50ms);
}
@keyframes rise { from { opacity: 0; transform: translateY(8px); } }
${REDUCE}`,
    js: `const list = document.getElementById('list');
[...list.children].forEach((li, i) => li.style.setProperty('--i', i));
document.querySelector('.btn').addEventListener('click', () => {
  [...list.children].forEach((li) => {
    li.style.animation = 'none';
    li.offsetHeight;
    li.style.animation = '';
  });
});`,
  },

  /* ---------------- 操作への反応 ---------------- */
  {
    id: 'ripple',
    cat: '操作への反応',
    name: 'リップル(波紋)',
    en: 'Ripple effect',
    alias: ['波紋', 'タップエフェクト', 'インクエフェクト', '押したときの広がり'],
    desc: '押した場所から、波紋のように色が広がる動き。押したことと、押した位置を伝える。',
    when: 'ボタンやリストの項目を押したときの手応えに。Android のアプリでよく使われます。',
    dur: '300〜400ms', ease: 'ease-out',
    h: 200,
    html: `<div class="demo">
  <button type="button" class="btn ripple">押してみてください</button>
  <button type="button" class="row ripple">リストの項目</button>
</div>`,
    css: `.demo { display: grid; gap: 12px; width: 260px; }
.ripple { position: relative; overflow: hidden; cursor: pointer; font: inherit; }
.btn { min-height: 48px; border: 0; border-radius: 10px; background: #2e5bff; color: #fff; font-weight: 700; }
.row { min-height: 52px; border: 1.5px solid #d5d8e3; border-radius: 10px; background: #fff; text-align: left; padding: 0 16px; }
.wave {
  position: absolute; border-radius: 50%; pointer-events: none;
  background: currentColor; opacity: 0.25; transform: scale(0);
  animation: wave 400ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
@keyframes wave { to { transform: scale(1); opacity: 0; } }
${REDUCE}`,
    js: `document.querySelectorAll('.ripple').forEach((el) => {
  el.addEventListener('pointerdown', (e) => {
    const r = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const wave = document.createElement('span');
    wave.className = 'wave';
    wave.style.width = wave.style.height = size + 'px';
    wave.style.left = (e.clientX - r.left - size / 2) + 'px';
    wave.style.top = (e.clientY - r.top - size / 2) + 'px';
    el.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  });
});`,
  },
  {
    id: 'shake',
    cat: '操作への反応',
    name: '揺れ(エラー)',
    en: 'Shake',
    alias: ['シェイク', 'ぶるぶる', '入力エラーの揺れ', '首振り'],
    desc: '入力欄を左右に小さく揺らして、「違う」と伝える動き。',
    when: 'パスワードの間違いなど、入力のエラーに。揺れだけに頼らず、必ずエラー文も出します。',
    dur: '300〜400ms', ease: 'ease-in-out',
    h: 220,
    html: `<form class="form" novalidate>
  <label for="code">確認コード(4桁)</label>
  <input id="code" inputmode="numeric" maxlength="4" aria-describedby="err">
  <p id="err" class="err" role="alert"></p>
  <button type="submit" class="btn">確認する</button>
</form>`,
    css: `.form { width: 240px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
input { min-height: 48px; padding: 0 14px; border: 1.5px solid #b9bdd0; border-radius: 10px; font: inherit; letter-spacing: 0.3em; }
input[aria-invalid="true"] { border-color: #c4221b; }
.err { margin: 0; min-height: 1.5em; font-size: 13px; color: #c4221b; font-weight: 700; }
.btn { min-height: 44px; border: 0; border-radius: 10px; background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.shake { animation: shake 360ms cubic-bezier(0.4, 0, 0.2, 1); }
@keyframes shake {
  20% { transform: translateX(-8px); }
  40% { transform: translateX(7px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(3px); }
}
${REDUCE}`,
    js: `const form = document.querySelector('.form');
const input = document.getElementById('code');
const err = document.getElementById('err');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = input.value === '1234';
  input.setAttribute('aria-invalid', String(!ok));
  err.textContent = ok ? '' : 'コードが違います。メールに届いた4桁を入力してください(デモの正解は 1234)';
  if (!ok) {
    input.classList.remove('shake');
    input.offsetHeight;
    input.classList.add('shake');
  } else {
    err.textContent = '';
    form.querySelector('.btn').textContent = '確認できました';
  }
});`,
  },
  {
    id: 'like',
    cat: '操作への反応',
    name: 'いいねのはじけ',
    en: 'Like / Burst animation',
    alias: ['ハートアニメーション', 'お気に入りの動き', 'はじける', 'マイクロインタラクション'],
    desc: 'ハートが弾んで、まわりに小さな粒が飛ぶ動き。押したうれしさを返す。',
    when: '「いいね」など、気軽で楽しい操作に。業務的な画面や、取り消しにくい操作には使いません。',
    dur: '300〜500ms', ease: '弾む(オーバーシュート)',
    h: 200,
    html: `<div class="demo">
  <button type="button" class="like" aria-pressed="false" aria-label="いいね">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 6c-2.3 4.4-9.3 9-9.3 9z"/></svg>
    <span class="dots" aria-hidden="true"></span>
  </button>
  <p class="count"><span id="n">41</span> 件のいいね</p>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 6px; }
.like { position: relative; width: 64px; height: 64px; border: 0; background: none; cursor: pointer; }
.like svg { width: 40px; height: 40px; fill: none; stroke: #4a4f6e; stroke-width: 2; }
.like[aria-pressed="true"] svg { fill: #e4245e; stroke: #e4245e; animation: beat 400ms cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes beat { 0% { transform: scale(0.6); } 100% { transform: scale(1); } }
.dots { position: absolute; inset: 0; pointer-events: none; }
.dots i {
  position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; margin: -3px; border-radius: 50%;
  background: #e4245e; animation: fly 450ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
@keyframes fly { to { transform: rotate(var(--a)) translateY(-30px); opacity: 0; } }
.like:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; border-radius: 50%; }
.count { margin: 0; font-size: 14px; color: #4a4f6e; }
${REDUCE}`,
    js: `const like = document.querySelector('.like');
const dots = document.querySelector('.dots');
const n = document.getElementById('n');
like.addEventListener('click', () => {
  const on = like.getAttribute('aria-pressed') !== 'true';
  like.setAttribute('aria-pressed', String(on));
  n.textContent = Number(n.textContent) + (on ? 1 : -1);
  dots.innerHTML = '';
  if (!on) return;
  for (let i = 0; i < 8; i++) {
    const d = document.createElement('i');
    d.style.setProperty('--a', (i * 45) + 'deg');
    dots.appendChild(d);
  }
});`,
  },
  {
    id: 'check',
    cat: '操作への反応',
    name: 'チェックマークを描く',
    en: 'Checkmark draw / Success animation',
    alias: ['完了アニメーション', '成功の表示', '線を描く', 'ストロークアニメーション'],
    desc: '円とチェックの線が、描かれるように現れる動き。完了したことをはっきり伝える。',
    when: '送信や支払いの完了など、ひと区切りついた瞬間に。表示のあとは、次にできることを示します。',
    dur: '400〜600ms', ease: 'ease-out',
    h: 240,
    html: `<div class="demo">
  <button type="button" class="btn" id="send">送信する</button>
  <div class="done" id="done" hidden>
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r="24"/>
      <path d="M15 27l7 7 15-16"/>
    </svg>
    <p role="status">送信しました</p>
  </div>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 10px; }
.btn { min-height: 44px; padding: 0 20px; border: 0; border-radius: 10px; background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.done { display: grid; justify-items: center; gap: 6px; }
.done p { margin: 0; font-weight: 700; color: #0b7a5a; }
svg { width: 72px; height: 72px; fill: none; stroke: #0b7a5a; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
/* 線の長さ分だけずらしておき、0 に戻して「描く」 */
circle { stroke-dasharray: 151; stroke-dashoffset: 151; animation: draw 400ms cubic-bezier(0, 0, 0.2, 1) forwards; }
path { stroke-dasharray: 36; stroke-dashoffset: 36; animation: draw 250ms cubic-bezier(0, 0, 0.2, 1) 350ms forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
${REDUCE}`,
    js: `const send = document.getElementById('send');
const done = document.getElementById('done');
send.addEventListener('click', () => {
  if (!done.hidden) {
    done.hidden = true;
    send.textContent = '送信する';
    return;
  }
  done.hidden = false;
  send.textContent = 'もう一度';
});`,
  },
  {
    id: 'countup',
    cat: '操作への反応',
    name: 'カウントアップ',
    en: 'Count-up / Number animation',
    alias: ['数字のアニメーション', 'カウンター', '数値が増える', 'ナンバーアニメーション'],
    desc: '数字が0から目標の値まで、くるくると増えていく動き。',
    when: '実績の数字や、集計結果を強調するとき。読み終わる前に止まるよう、1秒前後で終えます。',
    dur: '800〜1200ms', ease: 'ease-out(終わりをゆっくり)',
    h: 200,
    html: `<div class="demo">
  <p class="label">今月の利用者数</p>
  <p class="num"><span id="num">0</span>人</p>
  <button type="button" class="btn">もう一度再生</button>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 4px; }
.label { margin: 0; font-size: 14px; color: #4a4f6e; }
.num { margin: 0; font-size: 40px; font-weight: 800; font-variant-numeric: tabular-nums; }
.btn { margin-top: 6px; min-height: 40px; padding: 0 16px; border: 2px solid #171a33; border-radius: 10px; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }`,
    js: `const el = document.getElementById('num');
const TARGET = 12480;
const DURATION = 1000;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function run() {
  if (reduce) { el.textContent = TARGET.toLocaleString('ja-JP'); return; }
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, (now - start) / DURATION);
    const eased = 1 - Math.pow(1 - t, 3); // 終わりに向けて減速
    el.textContent = Math.round(TARGET * eased).toLocaleString('ja-JP');
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
document.querySelector('.btn').addEventListener('click', run);
run();`,
  },
  {
    id: 'hover-lift',
    cat: '操作への反応',
    name: 'ホバーで浮く',
    en: 'Hover lift',
    alias: ['ホバーエフェクト', 'マウスオーバー', '浮き上がる', 'カードホバー'],
    desc: 'マウスを乗せると、カードが少し持ち上がり影が濃くなる動き。押せることを伝える。',
    when: 'カード全体がリンクのとき。キーボードで選んだとき(フォーカス)にも同じ反応を出します。スマホにはホバーがないことに注意します。',
    dur: '150〜200ms', ease: 'ease-out',
    h: 240,
    html: `<div class="grid">
  <a class="card" href="#">
    <span class="thumb"></span>
    <strong>配色の基本</strong>
    <span>3色に絞るコツ</span>
  </a>
  <a class="card" href="#">
    <span class="thumb t2"></span>
    <strong>余白の取り方</strong>
    <span>近接の法則</span>
  </a>
</div>`,
    css: `.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: 320px; }
.card {
  display: grid; gap: 4px; padding: 10px; border-radius: 14px; background: #fff;
  border: 1.5px solid #d5d8e3; color: #171a33; text-decoration: none; font-size: 13px;
  transition: transform 180ms cubic-bezier(0, 0, 0.2, 1), box-shadow 180ms cubic-bezier(0, 0, 0.2, 1);
}
.card span:last-child { color: #4a4f6e; }
.thumb { height: 60px; border-radius: 8px; background: #2e5bff; }
.t2 { background: #0f9d77; }
.card:hover, .card:focus-visible {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(23, 26, 51, 0.15);
}
.card:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }
${REDUCE}`,
    js: `// デモ用: リンクを押しても移動しない
document.querySelectorAll('.card').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));`,
  },

  /* ---------------- 読み込み中 ---------------- */
  {
    id: 'dots',
    cat: '読み込み中',
    name: 'ドットのローディング',
    en: 'Loading dots / Typing indicator',
    alias: ['入力中表示', '…の点滅', 'ローディングドット', 'タイピングインジケーター'],
    desc: '3つの点が順に弾んで、「待っている」「相手が入力中」を伝える動き。',
    when: 'チャットの「入力中」や、短い読み込みに。終わりまでの時間が分かる処理には、プログレスバーを使います。',
    dur: '1周 1〜1.4秒(くり返し)', ease: 'ease-in-out',
    h: 180,
    html: `<div class="chat">
  <div class="bubble" role="status" aria-label="相手が入力中">
    <i></i><i></i><i></i>
  </div>
</div>`,
    css: `.bubble { display: inline-flex; gap: 5px; padding: 14px 16px; border-radius: 18px 18px 18px 4px; background: #e6e8f0; }
.bubble i {
  width: 8px; height: 8px; border-radius: 50%; background: #6b7090;
  animation: hop 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
.bubble i:nth-child(2) { animation-delay: 0.15s; }
.bubble i:nth-child(3) { animation-delay: 0.3s; }
@keyframes hop {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
  30% { transform: translateY(-6px); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .bubble i { animation: none; opacity: 0.7; }
}`,
  },
  {
    id: 'indeterminate',
    cat: '読み込み中',
    name: '終わりが分からないプログレスバー',
    en: 'Indeterminate progress bar',
    alias: ['不確定プログレス', '進捗バー(不定)', 'ローディングバー', 'ページ上部の読み込みバー'],
    desc: '残り時間が分からないとき、バーの一部が左右に流れ続ける表示。',
    when: '処理中なのは確かだが、どれくらいかかるか分からないとき。進み具合が分かるようになったら、通常のプログレスバーに切り替えます。',
    dur: '1周 1.5秒前後(くり返し)', ease: '標準(ease-in-out)',
    h: 170,
    html: `<div class="box">
  <p id="lbl">データを読み込んでいます</p>
  <div class="bar" role="progressbar" aria-labelledby="lbl"><span></span></div>
</div>`,
    css: `.box { width: 280px; display: grid; gap: 8px; }
.box p { margin: 0; font-size: 14px; font-weight: 700; }
.bar { position: relative; height: 6px; border-radius: 3px; background: #e6e8f0; overflow: hidden; }
.bar span {
  position: absolute; top: 0; bottom: 0; width: 40%; border-radius: 3px; background: #2e5bff;
  animation: slide 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes slide { from { left: -40%; } to { left: 100%; } }
@media (prefers-reduced-motion: reduce) {
  .bar span { animation-duration: 4s; }
}`,
  },

  /* ---------------- スクロールと画面遷移 ---------------- */
  {
    id: 'scroll-reveal',
    cat: 'スクロールと画面遷移',
    name: 'スクロールで表示',
    en: 'Scroll reveal',
    alias: ['スクロールアニメーション', 'ふわっと出る', 'フェードアップ', '表示領域に入ったら'],
    desc: '画面に入ってきた要素が、ふわっと現れる動き。',
    when: 'ランディングページなどで、読み進める楽しさを出すとき。毎回・すべての要素に付けると読む邪魔になるので、1回だけ・要所だけにします。デモでは、白い枠の中をスクロールしてみてください。',
    dur: '300〜400ms', ease: 'ease-out',
    h: 330,
    html: `<div class="demo">
  <div class="scroller" id="scroller" tabindex="0" role="region" aria-label="スクロールできる特長の一覧">
    <p class="hint">↓ この枠の中をスクロール</p>
    <section class="reveal">特長1: 実際に触って学べる</section>
    <section class="reveal">特長2: コードをすぐ試せる</section>
    <section class="reveal">特長3: 根拠となる資料つき</section>
    <section class="reveal">特長4: スマホでも見やすい</section>
    <section class="reveal">特長5: 動きを減らす設定に対応</section>
    <section class="reveal">さっそく始めましょう</section>
  </div>
  <button type="button" class="btn" id="reset">最初から</button>
</div>`,
    css: `.demo { width: min(100%, 320px); display: grid; gap: 10px; }
.scroller {
  height: 230px; overflow-y: auto; padding: 12px;
  background: #fff; border: 1.5px solid #d5d8e3; border-radius: 14px;
}
.scroller:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }
.hint { margin: 4px 0 120px; text-align: center; font-size: 14px; color: #4a4f6e; }
.reveal {
  margin-bottom: 14px; padding: 18px 16px; border-radius: 12px; background: #eef2ff; font-weight: 700;
  opacity: 0; transform: translateY(20px);
  transition: opacity 350ms cubic-bezier(0, 0, 0.2, 1), transform 350ms cubic-bezier(0, 0, 0.2, 1);
}
.reveal.is-in { opacity: 1; transform: none; }
.btn { justify-self: center; min-height: 40px; padding: 0 16px; border: 2px solid #171a33; border-radius: 10px; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }
@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
}`,
    js: `const scroller = document.getElementById('scroller');
const items = document.querySelectorAll('.reveal');
// 枠(scroller)の中で、要素が4割見えたら1回だけ表示する
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  });
}, { root: scroller, threshold: 0.4 });
items.forEach((el) => io.observe(el));
document.getElementById('reset').addEventListener('click', () => {
  scroller.scrollTop = 0;
  items.forEach((el) => {
    el.classList.remove('is-in');
    io.observe(el);
  });
});`,
  },
  {
    id: 'view-transition',
    cat: 'スクロールと画面遷移',
    name: '画面の切り替え',
    en: 'Page / View transition',
    alias: ['ページ遷移', 'ビュートランジション', 'View Transitions API', '画面遷移アニメーション'],
    desc: '一覧から詳細へなど、画面が切り替わるときに、つながりが分かるように動かす。押した色の四角が、詳細の大きな四角へ変形します。',
    when: '同じアプリの中で画面を行き来するとき。ブラウザの View Transitions API を使い、対応していない環境ではそのまま切り替えます。',
    dur: '250〜350ms', ease: '標準(ease-in-out)',
    h: 330,
    html: `<div class="app">
  <ul class="list" id="list">
    <li><button type="button" data-i="0"><span class="sw" style="background:#2e5bff"></span>ブルー</button></li>
    <li><button type="button" data-i="1"><span class="sw" style="background:#0f9d77"></span>グリーン</button></li>
    <li><button type="button" data-i="2"><span class="sw" style="background:#e4245e"></span>ピンク</button></li>
  </ul>
  <div class="detail" id="detail" hidden>
    <div class="hero" id="hero"></div>
    <h2 id="title"></h2>
    <button type="button" class="back" id="back">一覧へ戻る</button>
  </div>
</div>`,
    css: `/* display を指定した要素でも、hidden 属性で確実に隠す */
[hidden] { display: none !important; }
.app { width: min(100%, 300px); }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list button {
  display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 0 12px;
  border: 1.5px solid #d5d8e3; border-radius: 12px; background: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
.list button:focus-visible, .back:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }
.sw { width: 36px; height: 36px; border-radius: 8px; flex: none; }
.detail { display: grid; gap: 10px; }
.hero { height: 150px; border-radius: 16px; }
.detail h2 { margin: 0; font-size: 20px; }
.back { justify-self: start; min-height: 40px; padding: 0 14px; border: 2px solid #171a33; border-radius: 10px; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }
/* 変形する四角の動きの長さとカーブ */
::view-transition-group(swatch) { animation-duration: 350ms; animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 250ms; }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}`,
    js: `const NAMES = ['ブルー', 'グリーン', 'ピンク'];
const COLORS = ['#2e5bff', '#0f9d77', '#e4245e'];
const list = document.getElementById('list');
const detail = document.getElementById('detail');
const hero = document.getElementById('hero');
const title = document.getElementById('title');
let current = null;
// 対応ブラウザでは View Transitions API で、そうでなければそのまま切り替える
function transition(update) {
  if (document.startViewTransition) document.startViewTransition(update);
  else update();
}
list.querySelectorAll('button').forEach((b) => {
  b.addEventListener('click', () => {
    const i = Number(b.dataset.i);
    current = b.querySelector('.sw');
    // 切り替え前: 押した小さな四角に名前を付ける
    current.style.viewTransitionName = 'swatch';
    transition(() => {
      // 切り替え後: 同じ名前を大きな四角に付け替えると、ブラウザが変形させる
      current.style.viewTransitionName = '';
      hero.style.viewTransitionName = 'swatch';
      hero.style.background = COLORS[i];
      title.textContent = NAMES[i];
      list.hidden = true;
      detail.hidden = false;
      document.getElementById('back').focus();
    });
  });
});
document.getElementById('back').addEventListener('click', () => {
  transition(() => {
    hero.style.viewTransitionName = '';
    if (current) current.style.viewTransitionName = 'swatch';
    detail.hidden = true;
    list.hidden = false;
    if (current) current.closest('button').focus();
  });
});`,
  },
  {
    id: 'ticker',
    cat: 'スクロールと画面遷移',
    name: '流れるお知らせ(一時停止付き)',
    en: 'Ticker / Marquee with pause',
    alias: ['マーキー', 'ティッカー', '電光掲示板', '流れる文字', '自動再生'],
    desc: '横に流れ続けるお知らせ。自動で動くものには、止めるボタンを付ける。',
    when: '自動で始まり5秒より長く動くものは、止める手段が必要です(WCAG 2.2.2)。動きを減らす設定の人には、最初から止めて一覧で表示します。',
    dur: '速さは読める程度に(このデモは1周20秒)', ease: '等速(linear)',
    h: 200,
    html: `<div class="demo">
  <div class="ticker" role="region" aria-label="お知らせ">
    <div class="track">
      <ul class="items">
        <li>12/5 2:00〜4:00 にメンテナンスを行います</li>
        <li>新しい講座「配色の基本」を公開しました</li>
        <li>年末年始の営業日のお知らせ</li>
      </ul>
      <!-- 途切れずに流すための複製(読み上げでは読まない) -->
      <ul class="items" aria-hidden="true">
        <li>12/5 2:00〜4:00 にメンテナンスを行います</li>
        <li>新しい講座「配色の基本」を公開しました</li>
        <li>年末年始の営業日のお知らせ</li>
      </ul>
    </div>
  </div>
  <button type="button" class="pause" id="pause" aria-pressed="false">一時停止</button>
</div>`,
    css: `.demo { width: min(100%, 360px); display: grid; gap: 12px; justify-items: center; }
.ticker { width: 100%; overflow: hidden; border-radius: 10px; background: #171a33; color: #fff; }
/* 同じ内容を2つ並べ、ちょうど半分(1つ分)動いたら最初に戻す → 継ぎ目なく流れる */
.track { display: flex; width: max-content; animation: run 20s linear infinite; }
.items { display: flex; gap: 48px; margin: 0; padding: 10px 24px; list-style: none; }
.items li { white-space: nowrap; font-size: 14px; }
.ticker.is-paused .track { animation-play-state: paused; }
@keyframes run { to { transform: translateX(-50%); } }
.pause { min-height: 40px; padding: 0 16px; border: 2px solid #171a33; border-radius: 10px; background: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.pause:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .track { animation: none; width: auto; }
  .items { flex-direction: column; gap: 4px; padding: 10px 14px; }
  .items[aria-hidden="true"] { display: none; }
  .items li { white-space: normal; }
  .pause { display: none; }
}`,
    js: `const ticker = document.querySelector('.ticker');
const pause = document.getElementById('pause');
pause.addEventListener('click', () => {
  const paused = ticker.classList.toggle('is-paused');
  pause.setAttribute('aria-pressed', String(paused));
  pause.textContent = paused ? '再生' : '一時停止';
});`,
  },
]
