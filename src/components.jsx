import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { contacts } from './data.js'
import { useLang } from './LanguageContext.jsx'

// key — это ключ в словаре: текст ссылки берём из t.nav[key].
// to — страница нашего сайта, href — внешняя ссылка (откроется в новой вкладке).
const programLinks = [
  { to: '/about', key: 'about' },
  { to: '/curriculum', key: 'curriculum' },
  { to: '/teachers', key: 'teachers' },
  { to: '/career', key: 'career' },
]
const studentLinks = [
  { to: '/projects', key: 'projects' },
  { to: '/cases', key: 'cases' },
  { href: 'https://www.college.edu.kg/student-life', key: 'studentLife' },
]
const newsLink = { to: '/news', key: 'news' }
const contactsLink = { to: '/contacts', key: 'contacts' }

// Главное меню: у пункта со списком вместо to есть children
const menu = [
  { to: '/', key: 'home' },
  { key: 'program', children: programLinks },
  { key: 'students', children: studentLinks },
  newsLink,
  contactsLink,
]

// Ссылки на официальный сайт колледжа для подвала
const collegeLinks = [
  { href: 'https://www.college.edu.kg/admissions', key: 'admissions' },
  { href: 'https://www.college.edu.kg/student-life', key: 'studentLife' },
  { href: 'https://www.college.edu.kg/about', key: 'aboutCollege' },
  { href: 'https://www.college.edu.kg/affiliations', key: 'partners' },
]

// Одна ссылка меню: страница сайта (NavLink) или внешний сайт (обычный <a>)
function MenuLink({ item, onClick }) {
  const { t } = useLang()
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {t.nav[item.key]} ↗
      </a>
    )
  }
  return (
    <NavLink to={item.to} end={item.to === '/'} onClick={onClick}>
      {t.nav[item.key]}
    </NavLink>
  )
}

// Кнопки WhatsApp и Instagram: в шапке и на странице «Контакты»
export function ContactButtons() {
  const { t } = useLang()
  return (
    <div className="contact-buttons">
      <a className="btn" href={contacts.whatsapp} target="_blank" rel="noopener noreferrer">
        {t.header.whatsapp}
      </a>
      <a className="btn btn-outline" href={contacts.instagram.url} target="_blank" rel="noopener noreferrer">
        {/* Значок Instagram: квадрат со скруглёнными углами, круг и точка */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
        Instagram {contacts.instagram.name}
      </a>
    </div>
  )
}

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
  const [open, setOpen] = useState(false) // открыто ли бургер-меню на телефоне
  const [dropdown, setDropdown] = useState(null) // ключ открытого списка ('program', 'students') или null
  const { pathname } = useLocation()
  const { t } = useLang()
  const navRef = useRef(null)

  // Прокручиваем страницу вверх при переходе
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Клик мимо меню закрывает открытый список
  useEffect(() => {
    if (!dropdown) return
    const closeOnOutsideClick = (e) => {
      if (!navRef.current.contains(e.target)) setDropdown(null)
    }
    document.addEventListener('click', closeOnOutsideClick)
    return () => document.removeEventListener('click', closeOnOutsideClick)
  }, [dropdown])

  // Вызываем при клике на любую ссылку: переходим на страницу и закрываем меню
  function closeMenu() {
    setOpen(false)
    setDropdown(null)
  }

  return (
    <header className="header">
      {/* Тонкая полоса над шапкой: видна только на экранах, где кнопки не помещаются в меню */}
      <div className="topbar">
        <div className="container">
          <ContactButtons />
        </div>
      </div>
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
        <nav ref={navRef} className={open ? 'nav open' : 'nav'}>
          {menu.map((item) => {
            if (!item.children) return <MenuLink key={item.key} item={item} onClick={closeMenu} />

            const isOpen = dropdown === item.key
            // Пункт подсвечивается, если открыта одна из его страниц
            const isActive = item.children.some((c) => c.to && pathname.startsWith(c.to))
            return (
              <div key={item.key} className="dropdown">
                <button
                  className={isActive ? 'dropdown-toggle active' : 'dropdown-toggle'}
                  aria-expanded={isOpen}
                  onClick={() => setDropdown(isOpen ? null : item.key)}
                >
                  {t.nav[item.key]} <span className="caret" aria-hidden="true">▾</span>
                </button>
                <div className={isOpen ? 'dropdown-menu open' : 'dropdown-menu'}>
                  {item.children.map((c) => (
                    <MenuLink key={c.key} item={c} onClick={closeMenu} />
                  ))}
                </div>
              </div>
            )
          })}
          {/* Кнопки и переключатель внутри nav, поэтому они видны и в мобильном меню */}
          <div className="header-actions">
            <ContactButtons />
            <LanguageSwitcher />
          </div>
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
          {programLinks.map((l) => (
            <MenuLink key={l.key} item={l} />
          ))}
        </div>
        <div>
          <h4>{t.footer.students}</h4>
          {[studentLinks[0], studentLinks[1], newsLink, contactsLink].map((l) => (
            <MenuLink key={l.key} item={l} />
          ))}
        </div>
        <div>
          <h4>{t.footer.college}</h4>
          {collegeLinks.map((l) => (
            <MenuLink key={l.key} item={l} />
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

// Маскот-рупор на главной: качается, моргает, а фраза в облачке меняется каждые 3 секунды.
// Это украшение: не кнопка и не ссылка, рисунок скрыт от программ чтения с экрана.
export function Mascot() {
  const { t } = useLang()
  const [index, setIndex] = useState(0) // номер фразы, которая сейчас в облачке

  useEffect(() => {
    // Каждые 3 секунды берём следующую фразу; после последней — снова первая
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % t.home.mascot.length)
    }, 3000)
    // При уходе со страницы останавливаем таймер
    return () => clearInterval(timer)
  }, [t])

  return (
    <div className="mascot">
      <p className="mascot-bubble">{t.home.mascot[index]}</p>
      <svg className="mascot-svg" viewBox="0 0 160 120" aria-hidden="true">
        {/* Три дуги-волны перед раструбом */}
        <g className="mascot-waves" fill="none" stroke="#ff4f9a" strokeWidth="5" strokeLinecap="round">
          <path className="wave w1" d="M118 46 q8 14 0 28" />
          <path className="wave w2" d="M130 36 q13 24 0 48" />
          <path className="wave w3" d="M142 26 q18 34 0 68" />
        </g>
        <g className="mascot-body" stroke="#5b2a86" strokeWidth="4" strokeLinejoin="round">
          {/* Ручка */}
          <rect x="36" y="70" width="14" height="30" rx="6" fill="#ff4f9a" />
          {/* Рупор: узкая часть слева, раструб справа */}
          <path d="M18 48 L50 48 L104 18 L104 102 L50 72 L18 72 Z" fill="#ff4f9a" />
          <rect x="10" y="46" width="12" height="28" rx="5" fill="#ff4f9a" />
          {/* Глаза: моргают за счёт анимации */}
          <g className="mascot-eyes" fill="#5b2a86" stroke="none">
            <ellipse cx="66" cy="52" rx="5" ry="7" />
            <ellipse cx="84" cy="48" rx="5" ry="7" />
          </g>
          {/* Улыбка */}
          <path d="M64 70 q12 12 24 -2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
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
