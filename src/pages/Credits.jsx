import { Link } from 'react-router-dom'
import { CREDIT_GROUPS, ORIGINAL_PARTS } from '../credits.js'

export default function Credits() {
  const count = CREDIT_GROUPS.reduce((n, g) => n + g.items.length, 0)

  return (
    <div className="wrap page credits">
      <h1 className="h1">出典・参考資料</h1>
      <p className="lead">
        このサイトの文章、UI部品のデモとコード、図は、このサイトのために書き下ろしたものです。
        画像や他サイトの文章は転載していません。
        内容の根拠にした基準・研究・記事と、使っているフォントとソフトウェアを、サイト内の対応箇所とあわせて{count}件載せています。
      </p>

      {CREDIT_GROUPS.map((g) => (
        <section key={g.title} className="credit-group">
          <h2 className="h2">{g.title}</h2>
          {g.note && <p className="meta">{g.note}</p>}
          <ul className="credit-list">
            {g.items.map((c) => (
              <li key={c.url} className="credit">
                <h3 className="h3">
                  <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
                </h3>
                <p className="credit-by">{c.by}</p>
                <p>{c.what}</p>
                <div className="credit-uses">
                  <span className="credit-uses-label">サイト内の対応箇所</span>
                  <ul>
                    {c.uses.map((u) => (
                      <li key={u.label + (u.ext || '')}>
                        <Link to={u.to}>{u.label}</Link>
                        {u.ext && (
                          <>
                            {' '}
                            <a className="credit-ext" href={u.ext} target="_blank" rel="noopener noreferrer">
                              該当パターン
                            </a>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="credit-group">
        <h2 className="h2">特定の出典がない部分</h2>
        <p>
          次の部分は、一般に知られている設計の考え方をもとに、このサイトで書き下ろしたものです。
          特定の資料からの引用ではありません。
        </p>
        <ul className="credit-plain">
          {ORIGINAL_PARTS.map((o) => (
            <li key={o.label}><Link to={o.to}>{o.label}</Link></li>
          ))}
        </ul>
      </section>

      <p className="meta credit-date">リンク先は2026年12月に確認しました。</p>
    </div>
  )
}
