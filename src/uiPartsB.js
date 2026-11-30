// UI部品辞典のデータ(後半: ポップアップ類・表示)

export const PARTS_B = [
  /* ---------------- ポップアップ・重ねて出すもの ---------------- */
  {
    id: 'modal',
    cat: 'ポップアップ',
    name: 'モーダル',
    en: 'Modal / Dialog',
    alias: ['モーダルウィンドウ', 'ダイアログ', 'ポップアップ', 'ポップアップウィンドウ', 'ライトボックス'],
    desc: '画面の中央に出て、後ろを暗くし、閉じるまで後ろを操作できなくする窓。',
    when: '入力や確認など、いま対応してほしい重要な用件に。多用すると作業を止めるので、軽い通知にはトースト。',
    h: 260,
    html: `<button type="button" class="btn" id="open">ヘルプを開く</button>

<dialog id="dlg" aria-labelledby="dlg-title">
  <h2 id="dlg-title">ヘルプ</h2>
  <p>ここに説明が入ります。Escキーや外側のクリックでも閉じられます。</p>
  <button type="button" class="btn" id="close">閉じる</button>
</dialog>`,
    css: `.btn {
  min-height: 44px; padding: 0 20px; border: 0; border-radius: 10px;
  background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
dialog { width: min(320px, 90vw); border: 0; border-radius: 16px; padding: 24px; }
dialog::backdrop { background: rgba(10, 12, 30, 0.55); }
dialog h2 { margin: 0 0 8px; font-size: 18px; }
dialog p { margin: 0 0 16px; font-size: 14px; color: #4a4f6e; }`,
    js: `const dlg = document.getElementById('dlg');
document.getElementById('open').addEventListener('click', () => dlg.showModal());
document.getElementById('close').addEventListener('click', () => dlg.close());
// 外側(背景)をクリックしたら閉じる
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });`,
  },
  {
    id: 'confirm-dialog',
    cat: 'ポップアップ',
    name: '確認ダイアログ',
    en: 'Confirm dialog / Alert dialog',
    alias: ['アラートダイアログ', '確認ポップアップ', 'コンファーム', '削除確認'],
    desc: '「本当に実行しますか?」と確かめる、短いモーダル。',
    when: '削除や送信など、取り消しにくい操作の直前に。ボタンは「はい/いいえ」ではなく「削除する/キャンセル」のように結果が分かる言葉にします。',
    h: 280,
    html: `<button type="button" class="btn-danger" id="open">メモを削除</button>
<p id="result" role="status"></p>

<dialog id="dlg" role="alertdialog" aria-labelledby="t" aria-describedby="d">
  <h2 id="t">このメモを削除しますか?</h2>
  <p id="d">削除すると元に戻せません。</p>
  <div class="actions">
    <button type="button" class="btn-outline" id="cancel">キャンセル</button>
    <button type="button" class="btn-danger" id="ok">削除する</button>
  </div>
</dialog>`,
    css: `button { min-height: 44px; padding: 0 18px; border-radius: 10px; font: inherit; font-weight: 700; cursor: pointer; }
.btn-danger { border: 0; background: #c4221b; color: #fff; }
.btn-outline { border: 2px solid #171a33; background: #fff; color: #171a33; }
dialog { width: min(340px, 90vw); border: 0; border-radius: 16px; padding: 24px; }
dialog::backdrop { background: rgba(10, 12, 30, 0.55); }
dialog h2 { margin: 0 0 8px; font-size: 18px; }
dialog p { margin: 0 0 20px; font-size: 14px; color: #4a4f6e; }
.actions { display: flex; gap: 10px; justify-content: flex-end; }
#result { margin: 12px 0 0; font-size: 14px; min-height: 1.6em; }`,
    js: `const dlg = document.getElementById('dlg');
const result = document.getElementById('result');
document.getElementById('open').addEventListener('click', () => {
  dlg.showModal();
  // 取り消しにくい操作の確認は、安全な「キャンセル」に最初のフォーカスを置く
  document.getElementById('cancel').focus();
});
document.getElementById('cancel').addEventListener('click', () => dlg.close());
document.getElementById('ok').addEventListener('click', () => {
  dlg.close();
  result.textContent = 'メモを削除しました';
});`,
  },
  {
    id: 'popover',
    cat: 'ポップアップ',
    name: 'ポップオーバー',
    en: 'Popover',
    alias: ['ポップアップ', 'ふきだし', '吹き出しパネル', 'ポップアップメニュー'],
    desc: 'ボタンのすぐ近くに出る小さなパネル。外をクリックすると閉じる。後ろは暗くならず、操作もできる。',
    when: '補足の説明や、少しの設定など、ボタンの近くで完結する内容に。',
    h: 230,
    html: `<div class="pop-wrap">
  <button type="button" class="btn" id="trigger" aria-expanded="false" aria-controls="panel">共有する</button>
  <div id="panel" class="panel" hidden>
    <p>リンクをコピーして共有できます。</p>
    <button type="button" class="btn-outline">リンクをコピー</button>
  </div>
</div>`,
    css: `.pop-wrap { position: relative; }
button { min-height: 44px; padding: 0 18px; border-radius: 10px; font: inherit; font-weight: 700; cursor: pointer; }
.btn { border: 0; background: #2e5bff; color: #fff; }
.btn-outline { border: 2px solid #171a33; background: #fff; color: #171a33; }
.panel {
  position: absolute; top: calc(100% + 10px); left: 0; width: 240px;
  padding: 16px; background: #fff;
  border: 1.5px solid #d5d8e3; border-radius: 12px;
  box-shadow: 0 10px 24px rgba(23, 26, 51, 0.18);
}
.panel::before {
  content: ""; position: absolute; top: -7px; left: 24px;
  width: 12px; height: 12px; background: #fff;
  border-left: 1.5px solid #d5d8e3; border-top: 1.5px solid #d5d8e3;
  transform: rotate(45deg);
}
.panel p { margin: 0 0 12px; font-size: 14px; }`,
    js: `const trigger = document.getElementById('trigger');
const panel = document.getElementById('panel');
function setOpen(open) {
  trigger.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}
trigger.addEventListener('click', (e) => {
  e.stopPropagation();
  setOpen(panel.hidden);
});
// 外側のクリック、Escキーで閉じる
document.addEventListener('click', (e) => { if (!panel.contains(e.target)) setOpen(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setOpen(false); trigger.focus(); } });
// パネル内のボタン
const copyBtn = panel.querySelector('.btn-outline');
copyBtn.addEventListener('click', () => {
  copyBtn.textContent = 'コピーしました';
  setTimeout(() => { copyBtn.textContent = 'リンクをコピー'; setOpen(false); }, 1000);
});`,
  },
  {
    id: 'tooltip',
    cat: 'ポップアップ',
    name: 'ツールチップ',
    en: 'Tooltip',
    alias: ['ヒント', 'マウスオーバー説明', 'ホバーヒント', '吹き出し'],
    desc: 'ボタンに触れる(ホバー・フォーカス)と出る、一言の補足。',
    when: 'アイコンの意味など短い補足だけ。中にボタンやリンクは置きません。スマホにはホバーがないので、大事な情報は入れません。',
    h: 150,
    html: `<div class="tip-wrap">
  <button type="button" class="icon-btn" aria-describedby="tip" aria-label="コピー">⧉</button>
  <span id="tip" role="tooltip">リンクをコピー</span>
</div>`,
    css: `.tip-wrap { position: relative; display: inline-block; }
.icon-btn {
  width: 48px; height: 48px; font-size: 22px;
  border: 1.5px solid #d5d8e3; border-radius: 50%; background: #fff; cursor: pointer;
}
[role="tooltip"] {
  position: absolute; bottom: calc(100% + 8px); left: 50%;
  transform: translateX(-50%);
  padding: 6px 10px; border-radius: 6px;
  background: #171a33; color: #fff; font-size: 13px; white-space: nowrap;
  opacity: 0; visibility: hidden; pointer-events: none;
  transition: opacity 0.12s;
}
.tip-wrap:hover [role="tooltip"],
.tip-wrap:focus-within [role="tooltip"] { opacity: 1; visibility: visible; }
.icon-btn:active { transform: scale(0.94); }
.icon-btn:focus-visible { outline: 3px solid #2e5bff; outline-offset: 3px; }`,
    js: `// 押したら、ツールチップの文言で結果を伝える
const btn = document.querySelector('.icon-btn');
const tip = document.getElementById('tip');
btn.addEventListener('click', () => {
  tip.textContent = 'コピーしました';
  setTimeout(() => { tip.textContent = 'リンクをコピー'; }, 1500);
});`,
  },
  {
    id: 'dropdown-menu',
    cat: 'ポップアップ',
    name: 'ドロップダウンメニュー',
    en: 'Dropdown menu',
    alias: ['プルダウンメニュー', 'メニュー', 'アクションメニュー', 'コンテキストメニュー', 'ケバブメニュー'],
    desc: 'ボタンを押すと、操作の一覧が下に開く部品。',
    when: '「編集・複製・削除」のように、同じ対象への操作をまとめたいとき。選んだらすぐ閉じます。',
    h: 250,
    html: `<div class="dd">
  <button type="button" class="btn" id="dd-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="dd-menu">操作 ▾</button>
  <ul id="dd-menu" role="menu" hidden>
    <li role="none"><button role="menuitem" type="button">編集</button></li>
    <li role="none"><button role="menuitem" type="button">複製</button></li>
    <li role="none"><button role="menuitem" type="button" class="danger">削除</button></li>
  </ul>
  <p id="picked" role="status"></p>
</div>`,
    css: `.dd { position: relative; }
.btn {
  min-height: 44px; padding: 0 18px; border: 0; border-radius: 10px;
  background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
#dd-menu {
  position: absolute; top: calc(100% + 6px); left: 0; min-width: 160px;
  margin: 0; padding: 6px; list-style: none;
  background: #fff; border: 1.5px solid #d5d8e3; border-radius: 12px;
  box-shadow: 0 10px 24px rgba(23, 26, 51, 0.18);
}
#dd-menu button {
  display: block; width: 100%; min-height: 40px; padding: 0 12px;
  border: 0; border-radius: 8px; background: none; text-align: left; font: inherit; cursor: pointer;
}
#dd-menu button:hover, #dd-menu button:focus-visible { background: #eef0f6; outline: none; }
#dd-menu .danger { color: #c4221b; }
#picked { margin: 56px 0 0; font-size: 14px; }`,
    js: `const btn = document.getElementById('dd-btn');
const menu = document.getElementById('dd-menu');
const picked = document.getElementById('picked');
function setOpen(open) {
  btn.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
  if (open) menu.querySelector('button').focus();
}
btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(menu.hidden); });
menu.querySelectorAll('button').forEach((item) => {
  item.addEventListener('click', () => {
    picked.textContent = '「' + item.textContent + '」を選びました';
    setOpen(false);
    btn.focus();
  });
});
document.addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setOpen(false); btn.focus(); } });`,
  },
  {
    id: 'toast',
    cat: 'ポップアップ',
    name: 'トースト',
    en: 'Toast / Snackbar',
    alias: ['スナックバー', 'トースト通知', '一時メッセージ', 'フラッシュメッセージ'],
    desc: '画面の端に数秒だけ出て、自動で消える結果通知。',
    when: '「保存しました」のように、操作の結果を軽く伝えるとき。重要な情報は消えるので入れず、「元に戻す」を添えます。',
    h: 220,
    html: `<button type="button" class="btn" id="save">保存する</button>
<div id="toasts" role="status" aria-live="polite"></div>`,
    css: `.btn {
  min-height: 44px; padding: 0 20px; border: 0; border-radius: 10px;
  background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
#toasts { position: fixed; left: 0; right: 0; bottom: 16px; display: grid; justify-items: center; gap: 8px; pointer-events: none; }
.toast {
  display: flex; align-items: center; gap: 16px;
  padding: 10px 14px 10px 16px; border-radius: 10px;
  background: #171a33; color: #fff; font-size: 14px;
  pointer-events: auto;
  animation: in 0.2s ease-out;
}
.toast button { min-height: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: none; color: #ffd84a; font: inherit; font-weight: 700; cursor: pointer; }
@keyframes in { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .toast { animation: none; } }`,
    js: `const box = document.getElementById('toasts');
function showToast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = '<span></span><button type="button">元に戻す</button>';
  el.querySelector('span').textContent = message;
  el.querySelector('button').addEventListener('click', () => el.remove());
  box.appendChild(el);
  setTimeout(() => el.remove(), 4000); // 4秒で自動的に消える
}
document.getElementById('save').addEventListener('click', () => showToast('保存しました'));`,
  },
  {
    id: 'drawer',
    cat: 'ポップアップ',
    name: 'ドロワー',
    en: 'Drawer / Side sheet',
    alias: ['サイドシート', 'スライドメニュー', 'サイドメニュー', 'オフキャンバス', 'スライドパネル'],
    desc: '画面の横(右や左)から、すっと出てくる大きめのパネル。',
    when: '絞り込み条件や詳細の表示など、モーダルより情報が多いとき。後ろの画面を見ながら操作できます。',
    h: 280,
    html: `<button type="button" class="btn" id="open">絞り込み</button>

<dialog id="drawer" aria-labelledby="dt">
  <div class="head">
    <h2 id="dt">絞り込み</h2>
    <button type="button" class="x" id="close" aria-label="閉じる">×</button>
  </div>
  <label><input type="checkbox"> 在庫あり</label>
  <label><input type="checkbox"> 送料無料</label>
  <label><input type="checkbox"> レビュー4以上</label>
</dialog>`,
    css: `.btn {
  min-height: 44px; padding: 0 20px; border: 0; border-radius: 10px;
  background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
dialog#drawer {
  margin: 0 0 0 auto; height: 100%; max-height: none; width: 240px;
  border: 0; padding: 20px; background: #fff;
  box-shadow: -8px 0 24px rgba(23, 26, 51, 0.2);
}
dialog#drawer[open] { animation: slide 0.2s ease-out; }
dialog#drawer::backdrop { background: rgba(10, 12, 30, 0.45); }
@keyframes slide { from { transform: translateX(100%); } }
.head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
h2 { margin: 0; font-size: 18px; }
.x { width: 44px; height: 44px; border: 0; border-radius: 50%; background: none; font-size: 22px; cursor: pointer; }
label { display: flex; align-items: center; gap: 10px; min-height: 44px; }
input { width: 20px; height: 20px; accent-color: #2e5bff; }
@media (prefers-reduced-motion: reduce) { dialog#drawer[open] { animation: none; } }`,
    js: `const drawer = document.getElementById('drawer');
document.getElementById('open').addEventListener('click', () => drawer.showModal());
document.getElementById('close').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });`,
  },
  {
    id: 'bottom-sheet',
    cat: 'ポップアップ',
    name: 'ボトムシート',
    en: 'Bottom sheet',
    alias: ['アクションシート', '下から出るパネル', 'シート', 'モーダルシート'],
    desc: '画面の下から上へ出てくるパネル。スマホで親指が届きやすい。',
    when: 'スマホで、複数の選択肢や共有メニューを出すとき。上端のつまみで「引き下げて閉じられる」ことを示します。',
    h: 300,
    html: `<div class="demo">
  <button type="button" class="btn" id="open">共有</button>
  <p class="msg" role="status"></p>
</div>

<dialog id="sheet" aria-labelledby="st">
  <div class="grab" aria-hidden="true"></div>
  <h2 id="st">共有する</h2>
  <button type="button" class="row" data-done="リンクをコピーしました">リンクをコピー</button>
  <button type="button" class="row" data-done="メールの作成画面を開きます">メールで送る</button>
  <button type="button" class="row" id="close">キャンセル</button>
</dialog>`,
    css: `.btn {
  min-height: 44px; padding: 0 20px; border: 0; border-radius: 10px;
  background: #2e5bff; color: #fff; font: inherit; font-weight: 700; cursor: pointer;
}
dialog#sheet {
  margin: auto 0 0; width: 100%; max-width: none;
  border: 0; border-radius: 20px 20px 0 0; padding: 8px 16px 16px; background: #fff;
}
dialog#sheet[open] { animation: up 0.22s ease-out; }
dialog#sheet::backdrop { background: rgba(10, 12, 30, 0.45); }
@keyframes up { from { transform: translateY(100%); } }
.grab { width: 40px; height: 5px; margin: 4px auto 8px; border-radius: 3px; background: #c4c8d8; }
h2 { margin: 0 0 4px; font-size: 16px; text-align: center; }
.row { display: block; width: 100%; min-height: 48px; border: 0; border-top: 1px solid #e6e8f0; background: none; font: inherit; cursor: pointer; }
.row:hover, .row:active { background: #eef0f6; }
.demo { display: grid; justify-items: center; gap: 12px; }
.msg { margin: 0; min-height: 1.6em; font-size: 14px; font-weight: 700; color: #0b7a5a; }
@media (prefers-reduced-motion: reduce) { dialog#sheet[open] { animation: none; } }`,
    js: `const sheet = document.getElementById('sheet');
const msg = document.querySelector('.msg');
document.getElementById('open').addEventListener('click', () => {
  msg.textContent = '';
  sheet.showModal();
});
document.getElementById('close').addEventListener('click', () => sheet.close());
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
// 項目を選んだら、閉じて結果を伝える
sheet.querySelectorAll('[data-done]').forEach((row) => {
  row.addEventListener('click', () => {
    sheet.close();
    msg.textContent = row.dataset.done;
  });
});`,
  },

  /* ---------------- 表示 ---------------- */
  {
    id: 'alert',
    cat: '表示',
    name: 'アラート',
    en: 'Alert / Banner / Callout',
    alias: ['バナー', 'お知らせバー', 'メッセージボックス', 'コールアウト', '通知バー', 'インフォメーション'],
    desc: 'ページ内に出しっぱなしにする、情報・成功・注意・エラーのメッセージ。',
    when: '消えてほしくない重要な情報に。色だけでなく、アイコンと文言でも種類を伝えます。',
    h: 330,
    html: `<div class="alert info" role="status"><b aria-hidden="true">i</b><p>メンテナンスのお知らせ: 12/5 2:00〜4:00</p></div>
<div class="alert ok" role="status"><b aria-hidden="true">✓</b><p>プロフィールを保存しました。</p></div>
<div class="alert warn" role="status"><b aria-hidden="true">!</b><p>この操作は元に戻せません。</p></div>
<div class="alert err" role="alert"><b aria-hidden="true">×</b><p>通信に失敗しました。時間をおいて、もう一度お試しください。</p></div>`,
    css: `.alert { display: flex; gap: 10px; align-items: flex-start; width: 320px; margin: 0 0 8px; padding: 10px 14px; border-radius: 10px; border: 1.5px solid; font-size: 14px; }
.alert p { margin: 0; }
.alert b { display: grid; place-items: center; flex: none; width: 22px; height: 22px; border-radius: 50%; color: #fff; font-size: 13px; }
.info { background: #eaf0ff; border-color: #9db5ff; } .info b { background: #2e5bff; }
.ok   { background: #e5f6ef; border-color: #8fd3b8; } .ok b   { background: #0b7a5a; }
.warn { background: #fff6dc; border-color: #f0cf6a; } .warn b { background: #8a6200; }
.err  { background: #fdebe8; border-color: #f0a79d; } .err b  { background: #c4221b; }`,
  },
  {
    id: 'badge',
    cat: '表示',
    name: 'バッジ',
    en: 'Badge',
    alias: ['通知バッジ', 'カウントバッジ', '赤丸', 'ステータスラベル', 'ステータスバッジ'],
    desc: '件数や状態を小さく添える印。',
    when: '未読の件数や、「新着」「公開中」などの状態を示すとき。アイコンに重ねる場合も、件数は文字でも伝えます。',
    h: 130,
    html: `<div class="row">
  <button type="button" class="bell" aria-label="通知 3件">
    🔔<span class="count">3</span>
  </button>
  <button type="button" class="status ok">公開中</button>
  <button type="button" class="status draft">下書き</button>
</div>`,
    css: `.row { display: flex; align-items: center; gap: 16px; }
.bell { position: relative; width: 48px; height: 48px; font-size: 22px; border: 1.5px solid #d5d8e3; border-radius: 50%; background: #fff; }
.count {
  position: absolute; top: -4px; right: -4px;
  min-width: 20px; height: 20px; padding: 0 5px;
  border-radius: 10px; background: #c4221b; color: #fff;
  font-size: 12px; font-weight: 700; line-height: 20px;
}
.status { padding: 2px 10px; border-radius: 999px; font-size: 13px; font-weight: 700; }
.status.ok { background: #e5f6ef; color: #0b7a5a; }
.status.draft { background: #e6e8f0; color: #4a4f6e; }
.bell { cursor: pointer; }
.bell:active { transform: scale(0.94); }
.status { cursor: pointer; border: 0; font-family: inherit; }`,
    js: `// ベルを押すと既読になり、バッジが消える
const bell = document.querySelector('.bell');
bell.addEventListener('click', () => {
  const count = bell.querySelector('.count');
  if (count) count.remove();
  bell.setAttribute('aria-label', '通知 0件');
});
// 状態ラベルを押すと、公開中と下書きが切り替わる(デモ用)
document.querySelectorAll('.status').forEach((s) => {
  s.addEventListener('click', () => {
    const ok = s.classList.toggle('ok');
    s.classList.toggle('draft', !ok);
    s.textContent = ok ? '公開中' : '下書き';
  });
});`,
  },
  {
    id: 'chip',
    cat: '表示',
    name: 'チップ',
    en: 'Chip / Tag',
    alias: ['タグ', 'ラベル', 'フィルターチップ', 'ピル'],
    desc: '短い言葉を丸みのある枠に入れた部品。',
    when: '絞り込みの条件、タグ、選択済みの項目を表示するとき。「×」で外せるようにすると、条件の確認と解除が1か所でできます。',
    h: 130,
    html: `<ul class="chips" id="chips">
  <li><span>東京</span><button type="button" aria-label="東京を外す">×</button></li>
  <li><span>1万円以下</span><button type="button" aria-label="1万円以下を外す">×</button></li>
  <li><span>駅近</span><button type="button" aria-label="駅近を外す">×</button></li>
</ul>`,
    css: `.chips { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; }
.chips li { display: inline-flex; align-items: center; padding-left: 14px; border: 1.5px solid #b9bdd0; border-radius: 999px; background: #fff; font-size: 14px; }
.chips button { width: 36px; height: 36px; border: 0; border-radius: 50%; background: none; font-size: 16px; color: #4a4f6e; cursor: pointer; }
.chips button:hover { color: #c4221b; }`,
    js: `document.getElementById('chips').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (btn) btn.closest('li').remove();
});`,
  },
  {
    id: 'card',
    cat: '表示',
    name: 'カード',
    en: 'Card',
    alias: ['カードUI', 'パネル', 'タイル', '商品カード'],
    desc: '関連する情報(画像・見出し・説明・操作)を1つの枠にまとめた部品。',
    when: '同じ形の項目を並べて比べるとき。1枚のカードの中の操作は1つに絞り、カード全体がリンクなのか、ボタンだけなのかを統一します。',
    h: 300,
    html: `<article class="card">
  <div class="thumb" role="img" aria-label="記事のサムネイル"></div>
  <div class="body">
    <h3>タップ領域は44px以上に</h3>
    <p>指で押しやすい大きさの目安と、余白の取り方を解説します。</p>
    <a href="#">記事を読む</a>
  </div>
</article>`,
    css: `.card { width: 280px; overflow: hidden; background: #fff; border: 1.5px solid #d5d8e3; border-radius: 14px; }
.thumb { height: 100px; background: linear-gradient(135deg, #2e5bff, #7b4dff); }
.body { padding: 14px 16px 16px; }
h3 { margin: 0 0 6px; font-size: 16px; }
p { margin: 0 0 10px; font-size: 14px; color: #4a4f6e; }
a { color: #2e5bff; font-weight: 700; text-underline-offset: 3px; }
a:active { color: #1d3aa8; }`,
    js: `// デモ用: リンクを押しても移動せず、反応だけ見せる
const link = document.querySelector('.card a');
link.addEventListener('click', (e) => {
  e.preventDefault();
  link.textContent = link.textContent === '記事を読む' ? '記事を開きます…' : '記事を読む';
});`,
  },
  {
    id: 'accordion',
    cat: '表示',
    name: 'アコーディオン',
    en: 'Accordion / Disclosure',
    alias: ['折りたたみ', '開閉パネル', 'FAQ', 'よくある質問', 'トグルパネル'],
    desc: '見出しを押すと、内容が開閉する部品。',
    when: 'よくある質問のように、読む人によって必要な項目が違う長い情報に。大事な情報は隠さず、最初から見せます。',
    h: 240,
    html: `<div class="acc">
  <details open>
    <summary>返品はできますか?</summary>
    <p>商品到着後14日以内なら可能です。</p>
  </details>
  <details>
    <summary>送料はいくらですか?</summary>
    <p>5,000円以上のご注文で無料です。</p>
  </details>
  <details>
    <summary>支払い方法は?</summary>
    <p>カード、コンビニ払いに対応しています。</p>
  </details>
</div>`,
    css: `.acc { width: 300px; border-top: 1.5px solid #d5d8e3; }
details { border-bottom: 1.5px solid #d5d8e3; }
summary {
  display: flex; justify-content: space-between; align-items: center;
  min-height: 48px; padding: 0 4px; font-weight: 700; cursor: pointer; list-style: none;
}
summary::-webkit-details-marker { display: none; }
summary::after { content: "＋"; color: #4a4f6e; }
details[open] summary::after { content: "－"; }
summary:focus-visible { outline: 3px solid #2e5bff; outline-offset: -3px; }
details p { margin: 0; padding: 0 4px 14px; font-size: 14px; color: #4a4f6e; }`,
  },
  {
    id: 'avatar',
    cat: '表示',
    name: 'アバター',
    en: 'Avatar',
    alias: ['プロフィール画像', 'ユーザーアイコン', 'アイコン画像', '丸アイコン'],
    desc: 'ユーザーを示す丸いアイコン。画像がない場合は頭文字を入れる。',
    when: '誰の発言・作成物かを示すとき。画像が読み込めなくても名前が分かるよう、頭文字を代わりに表示します。',
    h: 130,
    html: `<div class="row">
  <span class="av" style="background:#2e5bff" role="img" aria-label="佐藤">佐</span>
  <span class="av" style="background:#0f9d77" role="img" aria-label="Tanaka">T</span>
  <div class="stack" role="img" aria-label="ほか2名">
    <span class="av" style="background:#ff7a1a">M</span>
    <span class="av" style="background:#7b4dff">K</span>
    <span class="av more">+2</span>
  </div>
</div>`,
    css: `.row { display: flex; align-items: center; gap: 20px; }
.av {
  display: grid; place-items: center;
  width: 44px; height: 44px; border-radius: 50%;
  color: #fff; font-weight: 700; border: 2px solid #fff;
}
.stack { display: flex; }
.stack .av + .av { margin-left: -12px; }
.av.more { background: #e6e8f0; color: #4a4f6e; font-size: 13px; }`,
  },
  {
    id: 'progress',
    cat: '表示',
    name: 'プログレスバーとスピナー',
    en: 'Progress bar / Spinner',
    alias: ['進捗バー', 'ローディング', 'ローダー', '読み込み中表示', 'くるくる'],
    desc: '処理の進み具合(バー)や、待っていること(スピナー)を示す部品。',
    when: '終わりまでの長さが分かるならバー、分からないならスピナー。1秒以内に終わるなら何も出さない方が自然です。',
    h: 170,
    html: `<div class="box">
  <label for="p">アップロード中 <output id="v">60</output>%</label>
  <progress id="p" max="100" value="60"></progress>
  <div class="wait"><span class="spin" role="status" aria-label="読み込み中"></span>読み込み中…</div>
</div>`,
    css: `.box { width: 280px; display: grid; gap: 10px; }
label { font-size: 14px; font-weight: 700; }
progress { width: 100%; height: 10px; accent-color: #2e5bff; }
.wait { display: flex; align-items: center; gap: 10px; font-size: 14px; color: #4a4f6e; }
.spin {
  width: 20px; height: 20px; border: 3px solid #d5d8e3; border-top-color: #2e5bff;
  border-radius: 50%; animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spin { animation-duration: 3s; } }`,
    js: `const p = document.getElementById('p');
const v = document.getElementById('v');
setInterval(() => {
  p.value = p.value >= 100 ? 0 : p.value + 10;
  v.textContent = p.value;
}, 800);`,
  },
  {
    id: 'skeleton',
    cat: '表示',
    name: 'スケルトン',
    en: 'Skeleton screen',
    alias: ['スケルトンスクリーン', 'スケルトンローディング', '読み込み中の骨組み', 'プレースホルダー表示'],
    desc: '読み込み中に、表示される内容の形を薄いグレーで先に見せる表示。',
    when: 'ページの構成が分かっていて、内容だけが遅れて届くとき。スピナーより「何が来るか」が伝わり、待ち時間が短く感じられます。',
    h: 190,
    html: `<div class="sk" aria-busy="true" aria-label="読み込み中">
  <div class="line av"></div>
  <div class="col">
    <div class="line"></div>
    <div class="line short"></div>
  </div>
</div>`,
    css: `.sk { display: flex; gap: 12px; align-items: center; width: 280px; }
.col { flex: 1; display: grid; gap: 10px; }
.line {
  height: 14px; border-radius: 7px;
  background: linear-gradient(90deg, #e6e8f0 25%, #f3f4f8 50%, #e6e8f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}
.line.av { width: 48px; height: 48px; border-radius: 50%; flex: none; }
.line.short { width: 60%; }
@keyframes shimmer { to { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .line { animation: none; } }`,
  },
]
