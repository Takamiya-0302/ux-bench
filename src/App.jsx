import { useEffect } from 'react'
import { NavLink, Route, Routes, useLocation, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Gallery from './pages/Gallery.jsx'
import GalleryDetail from './pages/GalleryDetail.jsx'
import Learn from './pages/Learn.jsx'
import Lesson from './pages/Lesson.jsx'
import Tools from './pages/Tools.jsx'
import Parts from './pages/Parts.jsx'
import Colors from './pages/Colors.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Credits from './pages/Credits.jsx'
import Motion from './pages/Motion.jsx'

const NAV = [
  { to: '/gallery', label: 'ギャラリー' },
  { to: '/parts', label: 'UI部品' },
  { to: '/colors', label: '配色提案' },
  { to: '/motion', label: 'アニメーション' },
  { to: '/learn', label: '教材' },
  { to: '/tools', label: 'ツール' },
]

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">本文へ移動</a>
      <header className="site-head">
        <div className="wrap head-row">
          <Link to="/" className="logo" aria-label="UX Bench ホーム">
            <span className="logo-mark" aria-hidden="true" />
            UX Bench
          </Link>
          <nav aria-label="メイン">
            <ul className="nav">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <ScrollTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/:id" element={<GalleryDetail />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:id" element={<Lesson />} />
          <Route path="/parts" element={<Parts />} />
          <Route path="/colors" element={<Colors />} />
          <Route path="/motion" element={<Motion />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-foot">
        <div className="wrap">
          <p>UX Bench は、UI/UXを見て、学んで、測って、作るための作業場です。</p>
          <p><Link to="/credits" className="foot-link">出典・参考資料</Link></p>
        </div>
      </footer>
    </>
  )
}

function NotFound() {
  return (
    <div className="wrap page">
      <h1 className="h1">ページが見つかりません</h1>
      <p className="lead">URLが変わったか、削除された可能性があります。</p>
      <Link className="btn" to="/">トップへ戻る</Link>
    </div>
  )
}
