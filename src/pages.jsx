import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Accordion, Counter, CtaBanner, Filter, Map, PageHeader } from './components.jsx'
import {
  careers, cases, contacts, curriculum, faq, formatDate, news, newsCategories,
  projectCategories, projects, skills, stats, steps, teachers,
} from './data.js'

function NewsCard({ item }) {
  return (
    <Link to={`/news/${item.id}`} className="card news-card">
      <div className="news-meta">
        <span className="tag">{item.category}</span>
        <time dateTime={item.date}>{formatDate(item.date)}</time>
      </div>
      <h3>{item.title}</h3>
      <p>{item.excerpt}</p>
      <span className="more">Читать →</span>
    </Link>
  )
}

function ProjectCard({ p }) {
  return (
    <article className="card project-card">
      <div className="project-cover" style={{ background: p.color }}>
        <span>{p.category}</span>
      </div>
      <div className="project-body">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <div className="muted small">{p.team} · {p.year}</div>
      </div>
    </article>
  )
}

const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date))

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="eyebrow">Направление «Маркетинг»</span>
            <h1>Научись продвигать <span className="accent">то, во что веришь</span></h1>
            <p className="lead">
              Учим маркетингу на реальных проектах: от первого поста в соцсетях до стратегии бренда.
              Практика в компаниях, портфолио к выпуску и востребованная профессия.
            </p>
            <div className="hero-actions">
              <Link to="/contacts" className="btn">Задать вопрос</Link>
              <Link to="/about" className="btn btn-outline">О направлении</Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="bubble b1">📈 +40% продаж</div>
            <div className="bubble b2">❤️ 2 500 подписчиков</div>
            <div className="bubble b3">🎯 180 заявок</div>
            <div className="hero-circle">M</div>
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <div className="stat-value"><Counter value={s.value} suffix={s.suffix} /></div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Чему ты научишься</h2>
          <div className="grid grid-3">
            {skills.map((s) => (
              <div key={s.title} className="card skill-card">
                <div className="skill-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Проекты студентов</h2>
            <Link to="/projects" className="more">Все проекты →</Link>
          </div>
          <div className="grid grid-3">
            {projects.slice(0, 3).map((p) => <ProjectCard key={p.title} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Новости</h2>
            <Link to="/news" className="more">Все новости →</Link>
          </div>
          <div className="grid grid-3">
            {sortedNews.slice(0, 3).map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <h2 className="section-title">Частые вопросы</h2>
          <Accordion items={faq} />
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

export function About() {
  return (
    <>
      <PageHeader
        title="О направлении"
        text="Маркетинг — это умение понять человека и предложить ему то, что действительно нужно."
      />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Что такое маркетинг?</h2>
            <p>
              Маркетолог изучает рынок и покупателей, придумывает, как рассказать о продукте,
              запускает рекламу и считает, что сработало. Эта профессия нужна любой компании:
              от кофейни до IT-корпорации.
            </p>
            <p>
              На направлении «Маркетинг» Инженерного колледжа мы соединяем креатив и точный расчёт.
              Инженерный подход помогает студентам работать с данными, а творческие задачи —
              находить нестандартные идеи.
            </p>
          </div>
          <div className="card highlight">
            <h3>Коротко о программе</h3>
            <ul className="check-list">
              <li>Срок обучения — 4 года (после 9 класса) или 3 года (после 11)</li>
              <li>Очная форма обучения</li>
              <li>Практика в компаниях-партнёрах</li>
              <li>Портфолио из реальных проектов</li>
              <li>Диплом о среднем профессиональном образовании</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2 className="section-title">Почему у нас</h2>
          <div className="grid grid-3">
            <div className="card"><h3>Практики, а не теоретики</h3><p>Большинство преподавателей работают в маркетинге и приносят на занятия реальные задачи.</p></div>
            <div className="card"><h3>Проекты с первого курса</h3><p>Студенты работают с настоящими клиентами: местным бизнесом, фестивалями, стартапами.</p></div>
            <div className="card"><h3>Командная работа</h3><p>Как в настоящем агентстве: у каждого своя роль — аналитик, дизайнер, копирайтер, менеджер.</p></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-title">Навыки выпускника</h2>
          <div className="grid grid-3">
            {skills.map((s) => (
              <div key={s.title} className="card skill-card">
                <div className="skill-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

export function Curriculum() {
  return (
    <>
      <PageHeader title="Учебный план" text="Каждый год — новый уровень: от основ до собственного дипломного проекта." />
      <section className="section">
        <div className="container timeline">
          {curriculum.map((c, i) => (
            <div key={c.year} className="timeline-item">
              <div className="timeline-dot">{i + 1}</div>
              <div className="card">
                <div className="timeline-head">
                  <h3>{c.year}</h3>
                  <span className="tag">{c.focus}</span>
                </div>
                <ul className="subject-list">
                  {c.subjects.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

export function Teachers() {
  return (
    <>
      <PageHeader title="Преподаватели" text="Нас учат люди, которые каждый день работают в маркетинге." />
      <section className="section">
        <div className="container grid grid-3">
          {teachers.map((t) => (
            <div key={t.name} className="card teacher-card">
              <div className="avatar">{t.initials}</div>
              <h3>{t.name}</h3>
              <div className="accent-text">{t.role}</div>
              <p>{t.subjects}</p>
              <p className="muted small">{t.exp}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export function Career() {
  return (
    <>
      <PageHeader title="Карьера" text="Кем можно работать после выпуска и как мы помогаем найти первую работу." />
      <section className="section">
        <div className="container">
          <h2 className="section-title">Профессии выпускников</h2>
          <div className="grid grid-3">
            {careers.map((c) => (
              <div key={c.title} className="card career-card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="salary">{c.salary}</div>
              </div>
            ))}
          </div>
          <p className="muted small note">Зарплаты указаны ориентировочно для начинающих специалистов.</p>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2 className="section-title">Путь к первой работе</h2>
          <div className="steps">
            {steps.map((s, i) => (
              <div key={s.title} className="step">
                <div className="step-num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

export function Projects() {
  const [category, setCategory] = useState('Все')
  const list = category === 'Все' ? projects : projects.filter((p) => p.category === category)
  return (
    <>
      <PageHeader title="Проекты студентов" text="Учебные и реальные проекты, которые студенты сделали за время обучения." />
      <section className="section">
        <div className="container">
          <Filter options={projectCategories} active={category} onChange={setCategory} />
          <div className="grid grid-3">
            {list.map((p) => <ProjectCard key={p.title} p={p} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export function Cases() {
  return (
    <>
      <PageHeader title="Кейсы" text="Как студенты решали задачи реальных клиентов: проблема, решение, результат." />
      <section className="section">
        <div className="container case-list">
          {cases.map((c) => (
            <article key={c.title} className="card case-card">
              <div className="muted small">Клиент: {c.client}</div>
              <h2>{c.title}</h2>
              <div className="case-grid">
                <div><h4>Задача</h4><p>{c.problem}</p></div>
                <div><h4>Решение</h4><p>{c.solution}</p></div>
                <div className="case-result"><h4>Результат</h4><p>{c.result}</p></div>
              </div>
              <div className="tags">
                {c.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

export function News() {
  const [category, setCategory] = useState('Все')
  const list = category === 'Все' ? sortedNews : sortedNews.filter((n) => n.category === category)
  return (
    <>
      <PageHeader title="Новости" text="События, достижения студентов и информация о поступлении." />
      <section className="section">
        <div className="container">
          <Filter options={newsCategories} active={category} onChange={setCategory} />
          <div className="grid grid-3">
            {list.map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export function NewsItem() {
  const { id } = useParams()
  const item = news.find((n) => n.id === id)
  if (!item) return <NotFound />
  const others = sortedNews.filter((n) => n.id !== id).slice(0, 3)
  return (
    <>
      <section className="page-header">
        <div className="container narrow">
          <Link to="/news" className="back">← Все новости</Link>
          <div className="news-meta">
            <span className="tag">{item.category}</span>
            <time dateTime={item.date}>{formatDate(item.date)}</time>
          </div>
          <h1>{item.title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container narrow article">
          {item.body.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2 className="section-title">Другие новости</h2>
          <div className="grid grid-3">
            {others.map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>
    </>
  )
}

const emptyForm = { name: '', email: '', phone: '', topic: '', message: '' }

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Введите имя (минимум 2 буквы)'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный email'
  if (form.phone.trim() && !/^\+?[\d\s()-]{9,}$/.test(form.phone.trim())) errors.phone = 'Введите корректный номер телефона'
  if (!form.topic) errors.topic = 'Выберите тему'
  if (form.message.trim().length < 10) errors.message = 'Вопрос должен быть не короче 10 символов'
  return errors
}

export function Contacts() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: undefined })
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSent(true)
      setForm(emptyForm)
    }
  }

  const field = (name, label, props = {}) => (
    <label className={errors[name] ? 'field has-error' : 'field'}>
      <span>{label}</span>
      <input name={name} value={form[name]} onChange={update} aria-invalid={!!errors[name]} {...props} />
      {errors[name] && <small className="error">{errors[name]}</small>}
    </label>
  )

  return (
    <>
      <PageHeader title="Контакты" text="Задайте вопрос о поступлении или обучении — мы ответим." />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Как с нами связаться</h2>
            <ul className="contact-list">
              <li><strong>Адрес</strong>{contacts.address}</li>
              <li><strong>Телефон</strong><a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a></li>
              <li><strong>Email</strong><a href={`mailto:${contacts.email}`}>{contacts.email}</a></li>
              <li><strong>Приёмная комиссия</strong>{contacts.hours}</li>
            </ul>
            <Map />
            <h3 className="faq-title">Частые вопросы</h3>
            <Accordion items={faq} />
          </div>
          <div className="card form-card">
            {sent ? (
              <div className="success" role="status">
                <div className="success-icon">✓</div>
                <h3>Спасибо! Вопрос отправлен</h3>
                <p>Мы ответим на указанный email в течение рабочего дня.</p>
                <button className="btn" onClick={() => setSent(false)}>Задать ещё вопрос</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3>Задать вопрос</h3>
                {field('name', 'Имя *', { autoComplete: 'name' })}
                {field('email', 'Email *', { type: 'email', autoComplete: 'email' })}
                {field('phone', 'Телефон', { type: 'tel', autoComplete: 'tel', placeholder: '+996 ...' })}
                <label className={errors.topic ? 'field has-error' : 'field'}>
                  <span>Тема *</span>
                  <select name="topic" value={form.topic} onChange={update} aria-invalid={!!errors.topic}>
                    <option value="">Выберите тему</option>
                    <option>Поступление</option>
                    <option>Учебный процесс</option>
                    <option>Практика и карьера</option>
                    <option>Другое</option>
                  </select>
                  {errors.topic && <small className="error">{errors.topic}</small>}
                </label>
                <label className={errors.message ? 'field has-error' : 'field'}>
                  <span>Ваш вопрос *</span>
                  <textarea name="message" rows="5" value={form.message} onChange={update} aria-invalid={!!errors.message} />
                  {errors.message && <small className="error">{errors.message}</small>}
                </label>
                <button type="submit" className="btn btn-block">Отправить</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <section className="section not-found">
      <div className="container narrow">
        <h1>404</h1>
        <p>Такой страницы нет. Возможно, она переехала.</p>
        <Link to="/" className="btn">На главную</Link>
      </div>
    </section>
  )
}
