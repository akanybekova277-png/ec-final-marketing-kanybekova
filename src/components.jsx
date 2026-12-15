import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { contacts } from './data.js'
import { useLang } from './LanguageContext.jsx'

// key — это ключ в словаре: текст ссылки берём из t.nav[key]
const links = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/curriculum', key: 'curriculum' },
  { to: '/teachers', key: 'teachers' },
  { to: '/career', key: 'career' },
  { to: '/projects', key: 'projects' },
  { to: '/cases', key: 'cases' },
  { to: '/news', key: 'news' },
  { to: '/contacts', key: 'contacts' },
]

// Кнопки переключателя: code — ключ в словаре, label — надпись на кнопке
const languages = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'ky', label: 'KG' },
]

function LanguageSwitcher() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label={t.header.language}>
      {languages.map((l) => (
        <button
          key={l.code}
          className={l.code === lang ? 'active' : ''}
          aria-pressed={l.code === lang}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

// light — белый вариант логотипа для тёмного подвала
function Logo({ light = false }) {
  const { t } = useLang()
  return (
    <>
      {/* Логотип E|C лежит в public/images, поэтому путь начинается с /images.
          alt пустой: название колледжа уже написано текстом рядом. */}
      <img
        className="logo-img"
        src={light ? '/images/logo-white.svg' : '/images/logo.svg'}
        alt=""
        width="50"
        height="30"
      />
      <span>
        {t.header.brand}
        <small>{t.header.college}</small>
      </span>
    </>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useLang()

  // Прокручиваем страницу вверх при переходе
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <Logo />
        </Link>
        <button
          className="burger"
          aria-label={t.header.menu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
        <nav className={open ? 'nav open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>
              {t.nav[l.key]}
            </NavLink>
          ))}
          {/* Переключатель внутри nav, поэтому он виден и в мобильном меню */}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  const { t, tr } = useLang()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="logo">
            <Logo light />
          </div>
          <p className="muted">{t.footer.tagline}</p>
        </div>
        <div>
          <h4>{t.footer.sections}</h4>
          {links.slice(1, 5).map((l) => (
            <Link key={l.to} to={l.to}>{t.nav[l.key]}</Link>
          ))}
        </div>
        <div>
          <h4>{t.footer.students}</h4>
          {links.slice(5).map((l) => (
            <Link key={l.to} to={l.to}>{t.nav[l.key]}</Link>
          ))}
        </div>
        <div>
          <h4>{t.footer.contacts}</h4>
          <p>{tr(contacts.address)}</p>
          <a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a>
          <SocialLinks />
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} {t.footer.copyright}</div>
    </footer>
  )
}

export function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export function PageHeader({ title, text }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}

// Счётчик, который начинает считать, когда появляется на экране
export function Counter({ value, suffix = '', duration = 1500 }) {
  const [current, setCurrent] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCurrent(Math.round(value * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration])

  return <span ref={ref}>{current}{suffix}</span>
}

// options — объект категорий из data.js: { all: {ru, en, ky}, smm: {...}, ... }
// active и onChange работают с ключом ('all', 'smm'), а на кнопке — перевод.
export function Filter({ options, active, onChange }) {
  const { t, tr } = useLang()
  return (
    <div className="filter" role="group" aria-label={t.common.filterLabel}>
      {Object.keys(options).map((key) => (
        <button
          key={key}
          className={key === active ? 'chip active' : 'chip'}
          aria-pressed={key === active}
          onClick={() => onChange(key)}
        >
          {tr(options[key])}
        </button>
      ))}
    </div>
  )
}

export function Accordion({ items }) {
  const { tr } = useLang()
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const open = i === openIndex
        return (
          <div key={item.q.ru} className={open ? 'acc-item open' : 'acc-item'}>
            <button
              className="acc-question"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? -1 : i)}
            >
              {tr(item.q)}
              <span className="acc-icon">+</span>
            </button>
            <div className="acc-answer">
              <p>{tr(item.a)}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Ссылки на соцсети колледжа: используются в подвале и на странице «Контакты».
// target="_blank" открывает ссылку в новой вкладке, rel — для безопасности.
export function SocialLinks() {
  return (
    <div className="social">
      {contacts.social.map((s) => (
        <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
      ))}
    </div>
  )
}

export function Map() {
  const { t } = useLang()
  // encodeURIComponent превращает адрес с пробелами и русскими буквами в безопасную часть ссылки
  const query = encodeURIComponent(contacts.mapQuery)
  return (
    <iframe
      src={`https://www.google.com/maps?q=${query}&output=embed`}
      title={t.map.title}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      style={{ width: '100%', height: '300px', border: 0, borderRadius: 'var(--radius)', marginTop: '24px', display: 'block' }}
    />
  )
}

export function CtaBanner() {
  const { t } = useLang()
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>
            <p className="cta-slogan">{t.cta.slogan}</p>
            <h2>{t.cta.title}</h2>
            <p>{t.cta.text}</p>
          </div>
          <Link to="/contacts" className="btn btn-light">{t.common.askQuestion}</Link>
        </div>
      </div>
    </section>
  )
}
