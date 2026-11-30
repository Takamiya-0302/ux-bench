// UI部品辞典のデータ(前半: ボタン・入力・ナビゲーション)
// 各部品の html / css / js は、そのまま iframe で動かしている。画面のデモ=コードの内容。

export const PARTS_A = [
  /* ---------------- ボタン ---------------- */
  {
    id: 'primary-button',
    cat: 'ボタン',
    name: '主ボタン',
    en: 'Primary button',
    alias: ['プライマリボタン', 'CTAボタン', '塗りボタン', 'ソリッドボタン'],
    desc: '画面でいちばん押してほしい操作。色で塗りつぶして目立たせます。',
    when: '1画面に1つだけ。「予約を確定する」のように、押した結果が分かる言葉にします。',
    h: 160,
    html: `<div class="demo">
  <button type="button" class="btn">予約を確定する</button>
  <p class="msg" role="status"></p>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 12px; }
.btn {
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 10px;
  background: #2e5bff;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.12s, transform 0.08s;
}
.btn:hover { background: #2449cc; }
.btn:active { transform: scale(0.97); background: #1d3aa8; }
.btn:focus-visible { outline: 3px solid #2e5bff; outline-offset: 3px; }
.msg { margin: 0; min-height: 1.6em; font-size: 14px; font-weight: 700; color: #0b7a5a; }`,
    js: `const btn = document.querySelector('.btn');
const msg = document.querySelector('.msg');
let count = 0;
btn.addEventListener('click', () => {
  count += 1;
  msg.textContent = '予約を確定しました(' + count + '回目)';
});`,
  },
  {
    id: 'secondary-button',
    cat: 'ボタン',
    name: '副ボタン',
    en: 'Secondary / Outline button',
    alias: ['セカンダリボタン', 'アウトラインボタン', '枠線ボタン', 'ゴーストボタン'],
    desc: '主ボタンの隣に置く、控えめな操作。枠線だけで描きます。',
    when: '「キャンセル」「あとで」など、主ボタンと並べる選択肢に使います。',
    h: 160,
    html: `<div class="demo">
  <button type="button" class="btn-outline">あとで決める</button>
  <p class="msg" role="status"></p>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 12px; }
.msg { margin: 0; min-height: 1.6em; font-size: 14px; font-weight: 700; color: #4a4f6e; }
.btn-outline:active { transform: scale(0.97); background: rgba(23, 26, 51, 0.16); }
.btn-outline {
  min-height: 44px;
  padding: 0 20px;
  border: 2px solid #171a33;
  border-radius: 10px;
  background: transparent;
  color: #171a33;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.btn-outline:hover { background: rgba(23, 26, 51, 0.08); }
.btn-outline:focus-visible { outline: 3px solid #2e5bff; outline-offset: 3px; }`,
    js: `const btn = document.querySelector('.btn-outline');
const msg = document.querySelector('.msg');
btn.addEventListener('click', () => {
  msg.textContent = 'あとで決めることにしました。';
});`,
  },
  {
    id: 'text-button',
    cat: 'ボタン',
    name: 'テキストボタン',
    en: 'Text button / Ghost button',
    alias: ['リンクボタン', 'テキストリンク風ボタン', 'フラットボタン'],
    desc: '背景も枠もない、文字だけのボタン。いちばん弱い操作です。',
    when: '「詳しく見る」「スキップ」など、押されなくても困らない操作に。',
    h: 160,
    html: `<div class="demo">
  <p class="step">説明 1 / 3</p>
  <button type="button" class="btn-text">スキップ</button>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 8px; }
.step { margin: 0; font-weight: 700; }
.btn-text:active { background: rgba(46, 91, 255, 0.2); }
.btn-text {
  min-height: 44px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: #2e5bff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.btn-text:hover { background: rgba(46, 91, 255, 0.1); }
.btn-text:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }`,
    js: `const btn = document.querySelector('.btn-text');
const step = document.querySelector('.step');
btn.addEventListener('click', () => {
  const skipped = btn.textContent === 'スキップ';
  step.textContent = skipped ? '説明を飛ばしました' : '説明 1 / 3';
  btn.textContent = skipped ? 'もう一度見る' : 'スキップ';
});`,
  },
  {
    id: 'icon-button',
    cat: 'ボタン',
    name: 'アイコンボタン',
    en: 'Icon button',
    alias: ['アイコンのみボタン', 'トグルアイコン'],
    desc: '文字を持たず、アイコンだけで示すボタン。',
    when: '意味が一目で分かるアイコンだけに。必ず aria-label で名前を付け、タップ領域は44px以上にします。',
    h: 130,
    html: `<button type="button" class="icon-btn" aria-label="お気に入りに追加" aria-pressed="false">
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 6c-2.3 4.4-9.3 9-9.3 9z"/>
  </svg>
</button>`,
    css: `.icon-btn {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 1.5px solid #d5d8e3;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
}
.icon-btn svg { fill: none; stroke: #171a33; stroke-width: 2; }
.icon-btn[aria-pressed="true"] svg { fill: #e4245e; stroke: #e4245e; }
.icon-btn:focus-visible { outline: 3px solid #2e5bff; outline-offset: 3px; }`,
    js: `const btn = document.querySelector('.icon-btn');
btn.addEventListener('click', () => {
  const on = btn.getAttribute('aria-pressed') === 'true';
  btn.setAttribute('aria-pressed', String(!on));
});`,
  },
  {
    id: 'fab',
    cat: 'ボタン',
    name: 'フローティングアクションボタン',
    en: 'FAB (Floating Action Button)',
    alias: ['FAB', '浮いている丸ボタン', '追加ボタン'],
    desc: '画面の隅に浮かせた、その画面の代表操作。',
    when: '「新規作成」など画面の主役の操作が1つあるとき。スクロールしても同じ位置にあります。',
    h: 200,
    html: `<div class="stage">
  <p class="title">メモの一覧(<span id="n">0</span>件)</p>
  <ul id="memos" role="status"></ul>
  <button type="button" class="fab" aria-label="メモを追加">＋</button>
  <button type="button" class="fab fab-ext"><span aria-hidden="true">＋</span> 新規作成</button>
</div>`,
    css: `.stage { position: relative; width: 100%; height: 160px; }
.title { margin: 0 0 4px; font-weight: 700; font-size: 14px; }
#memos { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
#memos li { padding: 2px 10px; border-radius: 6px; background: #fff; border: 1.5px solid #d5d8e3; font-size: 13px; }
.fab:active { transform: scale(0.94); }
.fab {
  position: absolute;
  right: 8px; bottom: 8px;
  width: 56px; height: 56px;
  border: 0; border-radius: 50%;
  background: #2e5bff; color: #fff;
  font-size: 28px; line-height: 1;
  box-shadow: 0 6px 16px rgba(23, 26, 51, 0.3);
  cursor: pointer;
}
.fab-ext {
  right: auto; left: 8px;
  width: auto; padding: 0 20px;
  border-radius: 28px;
  font-size: 16px; font-weight: 700; font-family: inherit;
}
.fab:focus-visible { outline: 3px solid #171a33; outline-offset: 3px; }`,
    js: `const memos = document.getElementById('memos');
const n = document.getElementById('n');
let count = 0;
document.querySelectorAll('.fab').forEach((fab) => {
  fab.addEventListener('click', () => {
    count += 1;
    n.textContent = count;
    const li = document.createElement('li');
    li.textContent = 'メモ ' + count;
    memos.appendChild(li);
    if (memos.children.length > 4) memos.firstElementChild.remove();
  });
});`,
  },
  {
    id: 'button-states',
    cat: 'ボタン',
    name: 'ボタンの状態',
    en: 'Button states (disabled / loading)',
    alias: ['無効ボタン', 'ディセーブル', 'ローディングボタン', '処理中ボタン'],
    desc: '押せない(無効)、処理中(ローディング)などの状態違い。',
    when: '押した直後に必ず反応を返します。処理中は二重に押されないよう、押せなくします。',
    h: 150,
    html: `<div class="row">
  <button type="button" class="btn" id="save">保存する</button>
  <button type="button" class="btn" disabled>送信する</button>
</div>`,
    css: `.row { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
.btn {
  min-height: 44px; padding: 0 20px;
  border: 0; border-radius: 10px;
  background: #2e5bff; color: #fff;
  font: inherit; font-weight: 700; cursor: pointer;
}
.btn:disabled { background: #d5d8e3; color: #6b7090; cursor: not-allowed; }
.btn[aria-busy="true"] { cursor: progress; opacity: 0.85; }
.btn[aria-busy="true"]::before {
  content: "";
  display: inline-block;
  width: 14px; height: 14px; margin-right: 8px;
  border: 2px solid #fff; border-right-color: transparent;
  border-radius: 50%;
  vertical-align: -2px;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .btn[aria-busy="true"]::before { animation: none; } }`,
    js: `const save = document.getElementById('save');
save.addEventListener('click', () => {
  save.setAttribute('aria-busy', 'true');
  save.disabled = true;
  save.textContent = '保存中…';
  setTimeout(() => {
    save.removeAttribute('aria-busy');
    save.disabled = false;
    save.textContent = '保存しました';
  }, 1500);
});`,
  },
  {
    id: 'danger-button',
    cat: 'ボタン',
    name: '破壊的ボタン',
    en: 'Destructive / Danger button',
    alias: ['削除ボタン', 'デンジャーボタン', '危険ボタン', '赤ボタン'],
    desc: '削除など、取り消しにくい操作に使う赤いボタン。',
    when: '主ボタンの隣に置かない。押したら確認を挟み(このデモは「2回押し」で確認)、色だけでなく「削除」と文字でも示します。',
    h: 170,
    html: `<div class="demo">
  <button type="button" class="btn-danger">アカウントを削除</button>
  <p class="msg" role="status"></p>
</div>`,
    css: `.demo { display: grid; justify-items: center; gap: 12px; text-align: center; }
.btn-danger {
  min-height: 44px; padding: 0 20px;
  border: 0; border-radius: 10px;
  background: #c4221b; color: #fff;
  font: inherit; font-weight: 700; cursor: pointer;
}
.btn-danger:hover { background: #a21a14; }
.btn-danger:active { transform: scale(0.97); }
.btn-danger.is-armed { background: #fff; color: #c4221b; box-shadow: inset 0 0 0 2px #c4221b; }
.btn-danger:disabled { background: #d5d8e3; color: #6b7090; cursor: default; }
.btn-danger:focus-visible { outline: 3px solid #c4221b; outline-offset: 3px; }
.msg { margin: 0; min-height: 1.6em; font-size: 14px; color: #4a4f6e; }`,
    js: `const btn = document.querySelector('.btn-danger');
const msg = document.querySelector('.msg');
let armed = false;
let timer;
function reset() {
  armed = false;
  btn.disabled = false;
  btn.classList.remove('is-armed');
  btn.textContent = 'アカウントを削除';
  msg.textContent = '';
}
btn.addEventListener('click', () => {
  if (!armed) {
    // 1回目: すぐには消さず、確認を求める
    armed = true;
    btn.classList.add('is-armed');
    btn.textContent = 'もう一度押すと削除';
    msg.textContent = '3秒以内にもう一度押すと削除されます。';
    timer = setTimeout(reset, 3000);
    return;
  }
  // 2回目: 実行する
  clearTimeout(timer);
  btn.classList.remove('is-armed');
  btn.disabled = true;
  btn.textContent = '削除しました';
  msg.textContent = 'デモなので、実際には何も消えていません。';
  setTimeout(reset, 2500);
});`,
  },
  {
    id: 'segmented',
    cat: 'ボタン',
    name: 'セグメントコントロール',
    en: 'Segmented control / Button group',
    alias: ['ボタングループ', '切り替えボタン', 'トグルグループ', 'ピル切替'],
    desc: '横に並べたボタンのうち、どれか1つを選ぶ部品。',
    when: '「日・週・月」のように、同じ場所で表示を切り替える選択肢が2〜4個のとき。',
    h: 130,
    html: `<div class="seg" role="group" aria-label="表示期間">
  <button type="button" aria-pressed="true">日</button>
  <button type="button" aria-pressed="false">週</button>
  <button type="button" aria-pressed="false">月</button>
</div>`,
    css: `.seg { display: inline-flex; padding: 4px; gap: 4px; background: #e6e8f0; border-radius: 12px; }
.seg button {
  min-width: 64px; min-height: 40px;
  border: 0; border-radius: 9px;
  background: transparent; color: #4a4f6e;
  font: inherit; font-weight: 700; cursor: pointer;
}
.seg button[aria-pressed="true"] { background: #fff; color: #171a33; box-shadow: 0 1px 3px rgba(23, 26, 51, 0.25); }
.seg button:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }`,
    js: `const buttons = document.querySelectorAll('.seg button');
buttons.forEach((b) => {
  b.addEventListener('click', () => {
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
});`,
  },

  /* ---------------- 入力 ---------------- */
  {
    id: 'text-field',
    cat: '入力',
    name: 'テキストフィールド',
    en: 'Text field / Text input',
    alias: ['テキストボックス', '入力欄', 'インプット', 'フォーム欄'],
    desc: 'ラベル・入力欄・補足・エラー文がセットになった入力部品。',
    when: 'ラベルは入力欄の上に常に表示します。エラーは入力欄のすぐ下に、直し方まで書きます。',
    h: 210,
    html: `<div class="field">
  <label for="mail">メールアドレス</label>
  <input id="mail" type="email" placeholder="you@example.com" aria-describedby="mail-help">
  <p id="mail-help" class="help">登録確認のメールを送ります。</p>
</div>`,
    css: `.field { width: 280px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
input {
  min-height: 48px; padding: 0 14px;
  border: 1.5px solid #b9bdd0; border-radius: 10px;
  font: inherit; background: #fff;
}
input:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }
.help { margin: 0; font-size: 13px; color: #4a4f6e; }
.field.is-error input { border-color: #c4221b; }
.field.is-error .help { color: #c4221b; font-weight: 700; }`,
    js: `const field = document.querySelector('.field');
const input = document.getElementById('mail');
const help = document.getElementById('mail-help');
input.addEventListener('blur', () => {
  const ok = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(input.value);
  field.classList.toggle('is-error', !ok);
  input.setAttribute('aria-invalid', String(!ok));
  help.textContent = ok ? '登録確認のメールを送ります。'
    : 'メールアドレスの形式で入力してください(例: you@example.com)';
});`,
  },
  {
    id: 'checkbox-radio',
    cat: '入力',
    name: 'チェックボックスとラジオボタン',
    en: 'Checkbox / Radio button',
    alias: ['チェックボックス', 'ラジオボタン', '選択ボタン', '複数選択', '単一選択'],
    desc: 'チェックボックスは複数選べる、ラジオボタンは1つだけ選べる。',
    when: '選択肢が少ない(2〜5個)ときに。ラベルごとタップできるようにし、押せる範囲を広げます。',
    h: 250,
    html: `<fieldset>
  <legend>通知を受け取る(複数選べる)</legend>
  <label><input type="checkbox" checked> メール</label>
  <label><input type="checkbox"> プッシュ通知</label>
</fieldset>
<fieldset>
  <legend>支払い方法(1つ選ぶ)</legend>
  <label><input type="radio" name="pay" checked> クレジットカード</label>
  <label><input type="radio" name="pay"> コンビニ払い</label>
</fieldset>`,
    css: `fieldset { border: 0; margin: 0 0 8px; padding: 0; }
legend { font-weight: 700; font-size: 14px; margin-bottom: 4px; padding: 0; }
label { display: flex; align-items: center; gap: 10px; min-height: 40px; cursor: pointer; }
input { width: 22px; height: 22px; accent-color: #2e5bff; }`,
  },
  {
    id: 'switch',
    cat: '入力',
    name: 'スイッチ',
    en: 'Switch / Toggle',
    alias: ['トグル', 'トグルスイッチ', 'オンオフ切替', 'ON/OFFスイッチ'],
    desc: '設定のオン・オフを切り替える部品。',
    when: '押した瞬間に設定が反映されるとき。「保存」を押して反映する設定にはチェックボックスを使います。',
    h: 130,
    html: `<div class="line">
  <span id="lbl">通知</span>
  <button type="button" class="sw" role="switch" aria-checked="false" aria-labelledby="lbl"></button>
  <span class="state" aria-hidden="true">オフ</span>
</div>`,
    css: `.line { display: flex; align-items: center; gap: 12px; font-weight: 700; }
.sw {
  position: relative; width: 52px; height: 32px;
  border: 0; border-radius: 16px; background: #b9bdd0; cursor: pointer;
  transition: background 0.15s;
}
.sw::after {
  content: ""; position: absolute; top: 3px; left: 3px;
  width: 26px; height: 26px; border-radius: 50%; background: #fff;
  transition: transform 0.15s;
}
.sw[aria-checked="true"] { background: #0b7a5a; }
.sw[aria-checked="true"]::after { transform: translateX(20px); }
.sw:focus-visible { outline: 3px solid #2e5bff; outline-offset: 3px; }
.state { font-size: 14px; color: #4a4f6e; min-width: 2em; }
@media (prefers-reduced-motion: reduce) { .sw, .sw::after { transition: none; } }`,
    js: `const sw = document.querySelector('.sw');
const state = document.querySelector('.state');
sw.addEventListener('click', () => {
  const on = sw.getAttribute('aria-checked') === 'true';
  sw.setAttribute('aria-checked', String(!on));
  state.textContent = on ? 'オフ' : 'オン';
});`,
  },
  {
    id: 'select',
    cat: '入力',
    name: 'セレクトボックス',
    en: 'Select / Dropdown',
    alias: ['プルダウン', 'ドロップダウン', '選択メニュー', 'コンボボックス'],
    desc: '選択肢の一覧から1つ選ぶ入力欄。',
    when: '選択肢が6個以上のとき。スマホでは標準の部品を使うと、OS標準の選択画面が出て使いやすいです。',
    h: 160,
    html: `<div class="field">
  <label for="area">お届け先の地域</label>
  <select id="area">
    <option>北海道</option>
    <option>東北</option>
    <option>関東</option>
    <option>近畿</option>
  </select>
</div>`,
    css: `.field { width: 240px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
select {
  min-height: 48px; padding: 0 12px;
  border: 1.5px solid #b9bdd0; border-radius: 10px;
  background: #fff; font: inherit;
}
select:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }`,
  },
  {
    id: 'slider',
    cat: '入力',
    name: 'スライダー',
    en: 'Slider / Range',
    alias: ['レンジスライダー', 'つまみ', 'バー調整'],
    desc: 'つまみを動かして、範囲の中から値を選ぶ部品。',
    when: '正確な値より「だいたいの量」を選ぶとき(音量・明るさ)。現在の値を数字でも見せます。',
    h: 150,
    html: `<div class="field">
  <label for="vol">音量: <output id="out">40</output></label>
  <input id="vol" type="range" min="0" max="100" value="40">
</div>`,
    css: `.field { width: 260px; display: grid; gap: 6px; }
label { font-weight: 700; font-size: 14px; }
input[type="range"] { width: 100%; min-height: 32px; accent-color: #2e5bff; }`,
    js: `const vol = document.getElementById('vol');
const out = document.getElementById('out');
vol.addEventListener('input', () => { out.textContent = vol.value; });`,
  },
  {
    id: 'search-field',
    cat: '入力',
    name: '検索ボックス',
    en: 'Search field',
    alias: ['サーチバー', '検索窓', '検索フォーム'],
    desc: '虫めがねのアイコンと、消去ボタンが付いた入力欄。',
    when: '入力欄の用途が一目で分かるよう、アイコンとプレースホルダーを添えます。',
    h: 130,
    html: `<form class="search" role="search">
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
  <input type="search" aria-label="キーワードで探す" placeholder="キーワードで探す">
</form>`,
    css: `.search { position: relative; width: 280px; }
.search svg { position: absolute; left: 14px; top: 14px; fill: none; stroke: #4a4f6e; stroke-width: 2; }
.search input {
  width: 100%; min-height: 48px; padding: 0 14px 0 44px;
  border: 1.5px solid #b9bdd0; border-radius: 24px;
  font: inherit; background: #fff;
}
.search input:focus-visible { outline: 3px solid #2e5bff; outline-offset: 1px; }`,
  },

  /* ---------------- ナビゲーション ---------------- */
  {
    id: 'tabs',
    cat: 'ナビゲーション',
    name: 'タブ',
    en: 'Tabs',
    alias: ['タブメニュー', 'タブバー', 'タブ切り替え'],
    desc: '同じ場所で、内容を切り替える見出しの並び。',
    when: '同じ階層の情報を、ページを移動せずに切り替えたいとき。3〜5個まで。',
    h: 200,
    html: `<div class="tabs">
  <div role="tablist" aria-label="アカウント">
    <button role="tab" id="t1" aria-selected="true" aria-controls="p1">概要</button>
    <button role="tab" id="t2" aria-selected="false" aria-controls="p2" tabindex="-1">履歴</button>
    <button role="tab" id="t3" aria-selected="false" aria-controls="p3" tabindex="-1">設定</button>
  </div>
  <div role="tabpanel" id="p1" aria-labelledby="t1">概要の内容です。</div>
  <div role="tabpanel" id="p2" aria-labelledby="t2" hidden>履歴の内容です。</div>
  <div role="tabpanel" id="p3" aria-labelledby="t3" hidden>設定の内容です。</div>
</div>`,
    css: `.tabs { width: 300px; }
[role="tablist"] { display: flex; border-bottom: 1.5px solid #d5d8e3; }
[role="tab"] {
  min-height: 44px; padding: 0 18px;
  border: 0; border-bottom: 3px solid transparent; margin-bottom: -1.5px;
  background: none; color: #4a4f6e;
  font: inherit; font-weight: 700; cursor: pointer;
}
[role="tab"][aria-selected="true"] { color: #171a33; border-bottom-color: #2e5bff; }
[role="tab"]:focus-visible { outline: 3px solid #2e5bff; outline-offset: -3px; }
[role="tabpanel"] { padding: 16px 4px; }`,
    js: `const tabs = [...document.querySelectorAll('[role="tab"]')];
function select(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});`,
  },
  {
    id: 'breadcrumb',
    cat: 'ナビゲーション',
    name: 'パンくずリスト',
    en: 'Breadcrumb',
    alias: ['パンくず', 'ブレッドクラム', '現在地表示'],
    desc: 'トップからいまのページまでの道のりを示す、リンクの並び。',
    when: '階層が深いサイトで、現在地と1つ上の階層へ戻る手段を示します。',
    h: 150,
    html: `<nav aria-label="パンくず">
  <ol class="crumbs">
    <li><a href="#">ホーム</a></li>
    <li><a href="#">教材</a></li>
    <li aria-current="page">フィッツの法則</li>
  </ol>
</nav>`,
    css: `.crumbs { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; font-size: 14px; }
.crumbs li + li::before { content: "/"; margin-right: 8px; color: #8a8fae; }
.crumbs a { color: #2e5bff; text-underline-offset: 3px; }
.crumbs [aria-current="page"] { color: #4a4f6e; font-weight: 700; }
.msg { margin: 12px 0 0; min-height: 1.6em; font-size: 13px; color: #4a4f6e; }`,
    js: `// デモ用: リンクを押しても移動せず、行き先を表示する
const msg = document.createElement('p');
msg.className = 'msg';
msg.setAttribute('role', 'status');
document.querySelector('nav').appendChild(msg);
document.querySelectorAll('.crumbs a').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    msg.textContent = '「' + a.textContent + '」のページへ移動します';
  });
});`,
  },
  {
    id: 'pagination',
    cat: 'ナビゲーション',
    name: 'ページネーション',
    en: 'Pagination',
    alias: ['ページ送り', 'ページャー', 'ページ番号'],
    desc: '一覧を複数ページに分け、番号で行き来する部品。',
    when: '件数が多い一覧に。現在のページは色だけでなく太さや枠でも区別します。',
    h: 110,
    html: `<nav aria-label="ページ送り">
  <ul class="pager">
    <li><a href="#" aria-label="前のページ">‹</a></li>
    <li><a href="#">1</a></li>
    <li><a href="#" aria-current="page">2</a></li>
    <li><a href="#">3</a></li>
    <li><a href="#" aria-label="次のページ">›</a></li>
  </ul>
</nav>`,
    css: `.pager { display: flex; gap: 6px; list-style: none; margin: 0; padding: 0; }
.pager a {
  display: grid; place-items: center;
  min-width: 44px; min-height: 44px;
  border: 1.5px solid #d5d8e3; border-radius: 10px;
  color: #171a33; text-decoration: none; background: #fff;
}
.pager a:hover { border-color: #171a33; }
.pager a[aria-current="page"] { background: #171a33; color: #fff; border-color: #171a33; font-weight: 700; }
.pager a:focus-visible { outline: 3px solid #2e5bff; outline-offset: 2px; }
.pager a[aria-disabled="true"] { opacity: 0.35; pointer-events: none; }`,
    js: `const links = [...document.querySelectorAll('.pager a')];
const prev = links[0];
const next = links[links.length - 1];
const nums = links.slice(1, -1);
let page = 2;
function go(n) {
  page = Math.min(Math.max(n, 1), nums.length);
  nums.forEach((a, i) => {
    if (i + 1 === page) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  prev.setAttribute('aria-disabled', String(page === 1));
  next.setAttribute('aria-disabled', String(page === nums.length));
}
prev.addEventListener('click', (e) => { e.preventDefault(); go(page - 1); });
next.addEventListener('click', (e) => { e.preventDefault(); go(page + 1); });
nums.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); go(i + 1); }));
go(page);`,
  },
  {
    id: 'stepper',
    cat: 'ナビゲーション',
    name: 'ステッパー',
    en: 'Stepper / Progress steps',
    alias: ['ステップ表示', '進捗ステップ', 'ウィザード'],
    desc: '全体で何段階あり、いまどこかを示す並び。',
    when: '申込みやチェックアウトなど、順番に進む入力に。段階数は最初に見せて、途中で増やしません。',
    h: 130,
    html: `<ol class="steps" aria-label="申込みの進み具合">
  <li class="done">お客様情報</li>
  <li class="now" aria-current="step">お届け先</li>
  <li>支払い</li>
  <li>確認</li>
</ol>`,
    css: `.steps { display: flex; gap: 6px; list-style: none; margin: 0; padding: 0; counter-reset: s; }
.steps li {
  counter-increment: s;
  display: grid; gap: 6px; justify-items: start;
  min-width: 72px; font-size: 13px; color: #4a4f6e;
}
.steps li::before {
  content: counter(s);
  display: grid; place-items: center;
  width: 28px; height: 28px; border-radius: 50%;
  border: 2px solid #b9bdd0; background: #fff; font-weight: 700;
}
.steps .done::before { content: "✓"; background: #0b7a5a; border-color: #0b7a5a; color: #fff; }
.steps .now { color: #171a33; font-weight: 700; }
.steps .now::before { border-color: #2e5bff; color: #2e5bff; }`,
  },
  {
    id: 'hamburger',
    cat: 'ナビゲーション',
    name: 'ハンバーガーメニュー',
    en: 'Hamburger menu',
    alias: ['ハンバーガーボタン', 'ナビメニュー', 'メニューボタン', '三本線'],
    desc: '三本線のボタンで、ナビゲーションを開閉する部品。',
    when: '画面が狭くてメニューを並べられないとき。主要な行き先は隠さず、見えるようにするのが理想です。',
    h: 230,
    html: `<div class="nav">
  <button type="button" class="burger" aria-expanded="false" aria-controls="menu" aria-label="メニューを開く">
    <span></span><span></span><span></span>
  </button>
  <ul id="menu" hidden>
    <li><a href="#">ホーム</a></li>
    <li><a href="#">ギャラリー</a></li>
    <li><a href="#">お問い合わせ</a></li>
  </ul>
</div>`,
    css: `.nav { width: 240px; }
.burger {
  width: 48px; height: 48px; padding: 0;
  display: grid; place-content: center; gap: 5px;
  border: 1.5px solid #d5d8e3; border-radius: 10px; background: #fff; cursor: pointer;
}
.burger span { display: block; width: 22px; height: 2.5px; border-radius: 2px; background: #171a33; transition: transform 0.15s, opacity 0.15s; }
.burger[aria-expanded="true"] span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
.burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.burger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }
.burger:focus-visible { outline: 3px solid #2e5bff; outline-offset: 3px; }
#menu { list-style: none; margin: 8px 0 0; padding: 6px; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px; }
#menu a { display: block; padding: 10px 12px; border-radius: 8px; color: #171a33; text-decoration: none; }
#menu a:hover { background: #eef0f6; }
@media (prefers-reduced-motion: reduce) { .burger span { transition: none; } }`,
    js: `const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!open));
  burger.setAttribute('aria-label', open ? 'メニューを開く' : 'メニューを閉じる');
  menu.hidden = open;
});
// デモ用: リンクを押したらメニューを閉じる(実際のサイトではページ移動する)
menu.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    burger.click();
  });
});`,
  },
]
