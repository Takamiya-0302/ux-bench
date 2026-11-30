// 出典・参考資料。to はサイト内のリンク先(HashRouter のパス)
const part = (name) => ({ label: `UI部品「${name}」`, to: `/parts?q=${encodeURIComponent(name)}` })
const lesson = (id, name) => ({ label: `教材「${name}」`, to: `/learn/${id}` })

export const CREDIT_GROUPS = [
  {
    title: 'アクセシビリティの基準・公式ガイドライン',
    items: [
      {
        name: 'Understanding SC 1.4.3: Contrast (Minimum)',
        by: 'W3C(WCAG 2.1 解説書)',
        url: 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum',
        what: '文字のコントラスト比(通常の文字4.5:1、大きな文字3:1)、大きな文字の定義(18pt以上、または14pt以上の太字)、相対輝度とコントラスト比の計算式。',
        uses: [
          lesson('contrast', 'コントラストと読みやすさ'),
          { label: 'ツール「コントラスト」の計算と判定', to: '/tools' },
          { label: '配色提案「読みやすさの確認」', to: '/colors' },
        ],
      },
      {
        name: 'Understanding SC 1.4.6: Contrast (Enhanced)',
        by: 'W3C(WCAG 2.1 解説書)',
        url: 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-enhanced',
        what: 'レベルAAAのコントラスト比(通常の文字7:1)。',
        uses: [
          lesson('contrast', 'コントラストと読みやすさ'),
          { label: 'ツール・配色提案の AAA 判定', to: '/tools' },
        ],
      },
      {
        name: 'Understanding SC 2.5.5: Target Size',
        by: 'W3C(WCAG 2.1 解説書)',
        url: 'https://www.w3.org/WAI/WCAG21/Understanding/target-size.html',
        what: '押せる部分の大きさを44×44 CSSピクセル以上にする基準(レベルAAA)。',
        uses: [
          { label: 'トップページのボタンのデモ(44pxの判定)', to: '/' },
          lesson('fitts', 'フィッツの法則'),
          { label: 'UI部品の各ボタンの大きさ', to: '/parts' },
        ],
      },
      {
        name: 'Human Interface Guidelines: Accessibility',
        by: 'Apple',
        url: 'https://developer.apple.com/design/human-interface-guidelines/accessibility',
        what: 'iOSの操作部品の標準サイズ44×44pt(最小28×28pt)、部品の周りの余白、色だけで情報を伝えないこと、自動で消える表示を減らすこと、動きを減らす設定への対応。',
        uses: [
          lesson('fitts', 'フィッツの法則'),
          lesson('contrast', 'コントラストと読みやすさ'),
          part('トースト'),
        ],
      },
      {
        name: 'Touch target size',
        by: 'Google(Android アクセシビリティ ヘルプ)',
        url: 'https://support.google.com/accessibility/android/answer/7101858',
        what: 'タッチできる部分の幅と高さを48dp以上にする推奨。',
        uses: [lesson('fitts', 'フィッツの法則')],
      },
      {
        name: 'Layouts and navigation patterns',
        by: 'Google(Android Developers)',
        url: 'https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns',
        what: 'ナビゲーションバーに置く行き先は3〜5個。最重要の操作1つにFAB(フローティングアクションボタン)を使う。',
        uses: [
          { label: 'ギャラリー「ボトムタブバー」', to: '/gallery' },
          part('ボトムナビゲーション'),
          part('フローティングアクションボタン'),
        ],
      },
      {
        name: 'prefers-reduced-motion',
        by: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion',
        what: '「視差効果を減らす」など、OSの動きを減らす設定を CSS で判定する方法。',
        uses: [
          lesson('feedback', 'フィードバックと状態'),
          { label: 'サイト全体とUI部品のアニメーション', to: '/parts' },
          { label: 'アニメーションの各デモ', to: '/motion' },
        ],
      },
      {
        name: 'Duration & easing(Material Design)',
        by: 'Google(Material Design ガイドライン)',
        url: 'https://m1.material.io/motion/duration-easing.html',
        what: 'スマホの画面遷移は300ms前後、入ってくる要素は225ms・出ていく要素は195ms、パソコンは150〜200ms、タブレットはスマホより約30%長く。入るときは減速、出るときは加速のカーブを使う。',
        uses: [
          { label: 'アニメーション「長さの目安」', to: '/motion' },
          { label: 'アニメーション「イージングと長さを試す」', to: '/motion' },
        ],
      },
      {
        name: 'Understanding SC 2.3.3: Animation from Interactions',
        by: 'W3C(WCAG 2.1 解説書)',
        url: 'https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions',
        what: '操作をきっかけに起きる動きを、必要なもの以外はオフにできるようにする基準(レベルAAA)。prefers-reduced-motion を使う方法が示されている。',
        uses: [{ label: 'アニメーションの全デモ(動きを減らす設定への対応)', to: '/motion' }],
      },
      {
        name: 'Understanding SC 2.2.2: Pause, Stop, Hide',
        by: 'W3C(WCAG 2.2 解説書)',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide',
        what: '自動で始まり、5秒より長く、ほかの内容と並んで動くものには、一時停止・停止・非表示の手段を用意する基準(レベルA)。',
        uses: [
          { label: 'アニメーション「流れるお知らせ(一時停止付き)」', to: '/motion' },
          part('カルーセル'),
        ],
      },
    ],
  },
  {
    title: 'UI部品の作り方(アクセシブルな実装)',
    note: 'UI部品辞典のコードの role や aria 属性、キーボード操作は、次のパターン集を参考にしています。',
    items: [
      {
        name: 'ARIA Authoring Practices Guide(APG)Patterns',
        by: 'W3C WAI',
        url: 'https://www.w3.org/WAI/ARIA/apg/patterns/',
        what: 'タブ、ダイアログ、メニューボタン、コンボボックスなど、部品ごとの推奨される構造とキーボード操作。',
        uses: [
          { ...part('タブ'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/' },
          { ...part('モーダル'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/' },
          { ...part('確認ダイアログ'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/' },
          { ...part('ドロップダウンメニュー'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/' },
          { ...part('スプリットボタン'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/' },
          { ...part('オートコンプリート'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/combobox/' },
          { ...part('スイッチ'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/switch/' },
          { ...part('カルーセル'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/carousel/' },
          { ...part('アコーディオン'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/accordion/' },
          { ...part('パンくずリスト'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/' },
          { ...part('数量ステッパー'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/' },
          { ...part('星評価'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/radio/' },
          { ...part('ツールチップ'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/' },
          { ...part('テーブル'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/table/' },
          { ...part('アラート'), ext: 'https://www.w3.org/WAI/ARIA/apg/patterns/alert/' },
        ],
      },
      {
        name: 'Report of the work undertaken by the Cookie Banner Taskforce(2023年1月)',
        by: '欧州データ保護会議(EDPB)',
        url: 'https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf',
        what: '断る選択肢がないバナーや、「すべて許可」だけを目立たせて誤解を招く配色を問題とした報告。色やコントラストの一律の基準は定めず、個別に判断するとしている。',
        uses: [part('Cookie同意バナー')],
      },
    ],
  },
  {
    title: '研究・UXの法則',
    items: [
      {
        name: 'The information capacity of the human motor system in controlling the amplitude of movement',
        by: 'Paul M. Fitts(1954)Journal of Experimental Psychology',
        url: 'https://pubmed.ncbi.nlm.nih.gov/13174710',
        what: '目標までの距離と大きさから、指し示すまでの時間を予測する「フィッツの法則」の元論文。',
        uses: [lesson('fitts', 'フィッツの法則')],
      },
      {
        name: 'On the Rate of Gain of Information',
        by: 'W. E. Hick(1952)Quarterly Journal of Experimental Psychology',
        url: 'https://journals.sagepub.com/doi/10.1080/17470215208416600',
        what: '選択肢の数が増えるほど反応時間が長くなる「ヒックの法則」の元論文。',
        uses: [lesson('hick', 'ヒックの法則')],
      },
      {
        name: 'Laws of UX',
        by: 'Jon Yablonski',
        url: 'https://lawsofux.com/',
        what: 'フィッツの法則、ヒックの法則、近接の法則など、UXの法則を短く図解した入門サイト。',
        uses: [
          lesson('fitts', 'フィッツの法則'),
          lesson('hick', 'ヒックの法則'),
          lesson('proximity', '近接とグルーピング'),
        ],
      },
      {
        name: 'Proximity Principle in Visual Design',
        by: 'Aurora Harley(Nielsen Norman Group, 2020)',
        url: 'https://www.nngroup.com/articles/gestalt-proximity/',
        what: '近くにあるものは関係があるものとして見られ、余白でグループを分けられるという、ゲシュタルトの近接の原理。',
        uses: [lesson('proximity', '近接とグルーピング')],
      },
      {
        name: 'Website Response Times',
        by: 'Jakob Nielsen(Nielsen Norman Group)',
        url: 'https://www.nngroup.com/articles/website-response-times/',
        what: '応答時間の3つの目安(0.1秒・1秒・10秒)と、それぞれでの人の感じ方。',
        uses: [lesson('feedback', 'フィードバックと状態')],
      },
      {
        name: 'Skeleton Screens 101',
        by: 'Samhita Tankala(Nielsen Norman Group, 2023)',
        url: 'https://www.nngroup.com/articles/skeleton-screens/',
        what: '待ち時間の長さに応じた、スケルトン・スピナー・プログレスバーの使い分け。1秒未満なら表示は不要。',
        uses: [part('スケルトン'), part('プログレスバーとスピナー')],
      },
      {
        name: 'Carousels on Mobile Devices',
        by: 'Raluca Budiu(Nielsen Norman Group, 2018)',
        url: 'https://www.nngroup.com/articles/mobile-carousels/',
        what: 'カルーセルの後ろの項目は見られにくく、大事なものを先頭に置くべきこと。自動で切り替えても見てもらえるとは限らないこと。',
        uses: [part('カルーセル')],
      },
    ],
  },
  {
    title: '配色・文字組み',
    items: [
      {
        name: 'ホームページの配色ツール厳選7つ!基礎知識やコツも解説',
        by: 'エックスサーバー株式会社',
        url: 'https://www.xserver.ne.jp/bizhp/homepage-color-scheme/',
        what: 'ベースカラー70%・メインカラー25%・アクセントカラー5%という配色比率。Web制作で広く紹介されている経験則で、研究に基づく基準ではありません。',
        uses: [{ label: '配色提案「面積の目安(70:25:5)」', to: '/colors' }],
      },
      {
        name: 'More Meaningful Typography',
        by: 'Tim Brown(A List Apart, 2011)',
        url: 'https://alistapart.com/article/more-meaningful-typography/',
        what: '黄金比や音楽の音程などの比率で文字サイズの段階を決める「モジュラースケール」の考え方。',
        uses: [{ label: 'ツール「文字サイズ」の比率', to: '/tools' }],
      },
    ],
  },
  {
    title: 'フォント・ソフトウェア',
    items: [
      {
        name: 'Dela Gothic One',
        by: 'artakana / SIL Open Font License 1.1',
        url: 'https://fonts.google.com/specimen/Dela+Gothic+One/about',
        what: '見出しの書体。Google Fonts から読み込んでいます。',
        uses: [{ label: 'サイト全体の見出し', to: '/' }],
      },
      {
        name: 'Noto Sans JP',
        by: 'Google / SIL Open Font License 1.1',
        url: 'https://fonts.google.com/noto/specimen/Noto+Sans+JP',
        what: '本文の書体。Google Fonts から読み込んでいます。',
        uses: [{ label: 'サイト全体の本文', to: '/' }],
      },
      {
        name: 'React',
        by: 'MIT License',
        url: 'https://react.dev/',
        what: '画面を組み立てるライブラリ。',
        uses: [{ label: 'サイト全体', to: '/' }],
      },
      {
        name: 'React Router',
        by: 'MIT License',
        url: 'https://github.com/remix-run/react-router',
        what: 'ページの切り替え(ルーティング)。',
        uses: [{ label: 'サイト全体', to: '/' }],
      },
      {
        name: 'Vite',
        by: 'MIT License',
        url: 'https://vite.dev',
        what: '開発サーバーとビルド。',
        uses: [{ label: 'サイト全体', to: '/' }],
      },
    ],
  },
]

// 特定の出典がない(このサイトで書き下ろした)部分
export const ORIGINAL_PARTS = [
  { label: 'ギャラリーの「使いやすい理由」', to: '/gallery' },
  { label: 'UI部品辞典の説明文と「使いどころ」', to: '/parts' },
  { label: 'ギャラリーの参考コード(各画面のデモ)', to: '/gallery' },
  { label: 'アニメーションの説明文と各デモのコード', to: '/motion' },
  { label: '教材「マイクロコピー」', to: '/learn/microcopy' },
  { label: '配色提案の「色の印象」(一般的な傾向をまとめたもの)', to: '/colors' },
  { label: '配色の8つのルール(補色・類似色など、色相環にもとづく一般的な色彩理論)', to: '/colors' },
]
