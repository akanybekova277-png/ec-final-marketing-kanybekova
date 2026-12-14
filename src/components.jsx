import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { contacts } from './data.js'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О направлении' },
  { to: '/curriculum', label: 'Учебный план' },
  { to: '/teachers', label: 'Преподаватели' },
  { to: '/career', label: 'Карьера' },
  { to: '/projects', label: 'Проекты' },
  { to: '/cases', label: 'Кейсы' },
  { to: '/news', label: 'Новости' },
  { to: '/contacts', label: 'Контакты' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Прокручиваем страницу вверх при переходе
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-mark">M</span>
          <span>
            Маркетинг
            <small>Инженерный колледж</small>
          </span>
        </Link>
        <button
          className="burger"
          aria-label="Меню"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
        <nav className={open ? 'nav open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="logo">
            <span className="logo-mark">M</span>
            <span>
              Маркетинг
              <small>Инженерный колледж</small>
            </span>
          </div>
          <p className="muted">Учим продвигать продукты, бренды и идеи.</p>
        </div>
        <div>
          <h4>Разделы</h4>
          {links.slice(1, 5).map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Студентам</h4>
          {links.slice(5).map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Контакты</h4>
          <p>{contacts.phone}</p>
          <p>{contacts.email}</p>
          <p>{contacts.hours}</p>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} Направление «Маркетинг», Инженерный колледж</div>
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

export function Filter({ options, active, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Фильтр по категории">
      {options.map((o) => (
        <button
          key={o}
          className={o === active ? 'chip active' : 'chip'}
          aria-pressed={o === active}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

export function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const open = i === openIndex
        return (
          <div key={item.q} className={open ? 'acc-item open' : 'acc-item'}>
            <button
              className="acc-question"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? -1 : i)}
            >
              {item.q}
              <span className="acc-icon">+</span>
            </button>
            <div className="acc-answer">
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Map() {
  // TODO: заменить на точный адрес колледжа
  return (
    <iframe
      src="https://www.google.com/maps?q=Бишкек&output=embed"
      title="Карта: как нас найти"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      style={{ width: '100%', height: '300px', border: 0, borderRadius: 'var(--radius)', marginTop: '24px', display: 'block' }}
    />
  )
}

export function CtaBanner() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>
            <h2>Остались вопросы о поступлении?</h2>
            <p>Напишите нам — ответим в течение рабочего дня.</p>
          </div>
          <Link to="/contacts" className="btn btn-light">Задать вопрос</Link>
        </div>
      </div>
    </section>
  )
}
