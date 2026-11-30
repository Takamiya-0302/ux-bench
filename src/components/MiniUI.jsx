import { readableOn } from '../lib/color.js'

function Bar({ w = '100%', h = 6, c }) {
  return <i className="mu-bar" style={{ width: w, height: h, background: c }} />
}

// ギャラリーのサムネイル。画像ではなくCSSで描いた小さなUI。
export default function MiniUI({ kind, accent }) {
  const on = readableOn(accent)
  const btn = { background: accent, color: on }

  const views = {
    login: (
      <div className="mu-col mu-gap">
        <Bar w="40%" h={8} />
        <div className="mu-field"><Bar w="30%" /></div>
        <div className="mu-field"><Bar w="45%" /></div>
        <div className="mu-btn" style={btn}>ログイン</div>
      </div>
    ),
    pricing: (
      <div className="mu-row mu-gap">
        {[0, 1, 2].map((i) => (
          <div key={i} className={'mu-plan' + (i === 1 ? ' is-on' : '')} style={i === 1 ? { borderColor: accent } : null}>
            <Bar w="50%" />
            <b style={i === 1 ? { color: accent } : null}>{['0', '980', '2,480'][i]}</b>
            <Bar /><Bar w="70%" />
          </div>
        ))}
      </div>
    ),
    dashboard: (
      <div className="mu-col mu-gap">
        <div className="mu-row mu-gap">
          <div className="mu-stat"><Bar w="50%" /><b style={{ color: accent }}>¥1.2M</b></div>
          <div className="mu-stat"><Bar w="50%" /><b>+8%</b></div>
        </div>
        <div className="mu-chart">
          {[30, 48, 38, 62, 54, 78, 70].map((h, i) => (
            <i key={i} style={{ height: h + '%', background: i === 5 ? accent : undefined }} />
          ))}
        </div>
      </div>
    ),
    onboarding: (
      <div className="mu-col mu-gap mu-center">
        <div className="mu-blob" style={{ background: accent }} />
        <Bar w="60%" h={8} /><Bar w="45%" />
        <div className="mu-dots">
          <i style={{ background: accent }} /><i /><i />
        </div>
        <div className="mu-btn" style={btn}>次へ</div>
      </div>
    ),
    empty: (
      <div className="mu-col mu-gap mu-center">
        <div className="mu-ring" style={{ borderColor: accent }} />
        <Bar w="55%" h={8} /><Bar w="70%" />
        <div className="mu-btn" style={btn}>最初の1件を追加</div>
      </div>
    ),
    toast: (
      <div className="mu-col mu-gap">
        <Bar w="70%" /><Bar w="55%" /><Bar w="62%" />
        <div className="mu-toast" style={{ background: accent, color: on }}>
          保存しました <u>元に戻す</u>
        </div>
      </div>
    ),
    search: (
      <div className="mu-col mu-gap">
        <div className="mu-field"><Bar w="35%" /></div>
        <div className="mu-row mu-gap">
          <span className="mu-chip" style={{ background: accent, color: on }}>東京</span>
          <span className="mu-chip">1万円以下</span>
        </div>
        <div className="mu-row mu-gap"><Bar h={22} /><Bar h={22} /></div>
      </div>
    ),
    steps: (
      <div className="mu-col mu-gap">
        <div className="mu-row mu-steps">
          {[0, 1, 2].map((i) => (
            <i key={i} style={i < 2 ? { background: accent } : null} />
          ))}
        </div>
        <div className="mu-field"><Bar w="40%" /></div>
        <div className="mu-field"><Bar w="55%" /></div>
        <div className="mu-btn" style={btn}>次へ進む</div>
      </div>
    ),
    tabbar: (
      <div className="mu-phone">
        <div className="mu-col mu-gap"><Bar w="50%" h={8} /><Bar /><Bar w="80%" /></div>
        <div className="mu-tabs">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>
              <i style={i === 0 ? { background: accent } : null} />
              <em style={i === 0 ? { background: accent } : null} />
            </span>
          ))}
        </div>
      </div>
    ),
    error: (
      <div className="mu-col mu-gap mu-center">
        <div className="mu-warn" style={{ color: accent }}>!</div>
        <Bar w="60%" h={8} /><Bar w="75%" />
        <div className="mu-btn" style={btn}>もう一度読み込む</div>
      </div>
    ),
    settings: (
      <div className="mu-col mu-gap">
        {[true, false, true].map((on, i) => (
          <div key={i} className="mu-setrow">
            <Bar w="45%" />
            <i className="mu-sw" style={on ? { background: accent } : null} />
          </div>
        ))}
        <div className="mu-btn" style={{ background: '#c4221b', color: '#fff' }}>削除</div>
      </div>
    ),
    product: (
      <div className="mu-col mu-gap">
        <div className="mu-photo" style={{ background: accent }} />
        <Bar w="60%" h={8} />
        <b className="mu-price">3,980円</b>
        <div className="mu-row mu-gap">
          <span className="mu-chip">− 1 ＋</span>
          <div className="mu-btn mu-grow" style={btn}>カートに入れる</div>
        </div>
      </div>
    ),
    chat: (
      <div className="mu-col mu-gap">
        <span className="mu-bubble">こんにちは</span>
        <span className="mu-bubble mu-me" style={btn}>質問があります</span>
        <span className="mu-bubble mu-dots"><i /><i /><i /></span>
        <div className="mu-field mu-round"><Bar w="40%" /></div>
      </div>
    ),
    notifications: (
      <div className="mu-col mu-gap">
        {[true, true, false].map((unread, i) => (
          <div key={i} className="mu-note">
            <i style={{ background: unread ? accent : 'transparent' }} />
            <Bar w={unread ? '70%' : '55%'} h={unread ? 7 : 6} />
          </div>
        ))}
      </div>
    ),
    articles: (
      <div className="mu-col mu-gap">
        <div className="mu-row mu-gap">
          <span className="mu-chip" style={btn}>すべて</span>
          <span className="mu-chip">デザイン</span>
        </div>
        <div className="mu-grid">
          {['#c4dcff', '#c8f0de', '#ffd9c2', '#e3d6ff'].map((c) => (
            <div key={c} className="mu-acard"><i style={{ background: c }} /><Bar w="70%" /></div>
          ))}
        </div>
      </div>
    ),
    faq: (
      <div className="mu-col mu-gap">
        <div className="mu-field mu-round"><Bar w="35%" /></div>
        {['＋', '－', '＋'].map((s, i) => (
          <div key={i} className="mu-faq">
            <Bar w="60%" />
            <span style={i === 1 ? { color: accent } : null}>{s}</span>
          </div>
        ))}
      </div>
    ),
  }

  return <div className="mu" aria-hidden="true">{views[kind]}</div>
}
