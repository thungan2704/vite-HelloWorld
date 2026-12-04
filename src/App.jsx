import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-pill">
          <span className="brand-dot" aria-hidden="true" />
          <span>Ứng dụng Web • React + Vite</span>
        </div>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Chuyển đổi giao diện sáng/tối"
        >
          <span>{theme === 'dark' ? '☀️ Sáng' : '🌙 Tối'}</span>
        </button>
      </header>

      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div className="profile-block">
          <h1 className="student-name">TRỊNH THU NGÂN</h1>

          <div className="meta-badges">
            <span className="meta-badge">
              STT <strong>20</strong>
            </span>
            <span className="meta-badge">Công nghệ Thông tin</span>
            <span className="meta-badge">Môn: Ứng dụng Web</span>
          </div>

          <p className="subtitle">
            Xây dựng giao diện web tương tác với React
          </p>
        </div>

        <div className="counter-group">
          <button
            type="button"
            className="counter"
            onClick={() => setCount((c) => c + 1)}
          >
            <span>Count is</span>
            <span className="counter-pill">{count}</span>
          </button>

          {count > 0 && (
            <button
              type="button"
              className="reset-btn"
              onClick={() => setCount(0)}
            >
              Đặt lại
            </button>
          )}
        </div>
      </section>

      <section id="next-steps">
        <article id="docs" className="info-card">
          <div className="card-header">
            <span className="icon-wrap" aria-hidden="true">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#documentation-icon"></use>
              </svg>
            </span>
            <h2>Tài liệu</h2>
          </div>
          <p className="card-desc">
            Tài liệu chính thức và câu hỏi thường gặp (Q&amp;A) cho Vite &amp; React
          </p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                <img className="logo" src={viteLogo} alt="" />
                Khám phá ngay
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                <img className="button-icon" src={reactLogo} alt="" />
                Tìm hiểu thêm
              </a>
            </li>
          </ul>
        </article>

        <article id="social" className="info-card">
          <div className="card-header">
            <span className="icon-wrap" aria-hidden="true">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#social-icon"></use>
              </svg>
            </span>
            <h2>Kết nối với chúng tôi</h2>
          </div>
          <p className="card-desc">Tham gia cộng đồng phát triển mã nguồn mở</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank" rel="noreferrer">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank" rel="noreferrer">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </article>
      </section>

      <footer className="footer-note">
        Thực hành Buổi 1 • React + Vite
      </footer>
    </main>
  )
}

export default App
