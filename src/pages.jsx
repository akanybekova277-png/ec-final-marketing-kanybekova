import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Accordion, ContactButtons, Counter, CtaBanner, Filter, Map, Mascot, PageHeader } from './components.jsx'
import {
  careers, cases, contacts, curriculum, faq, formatDate, news, newsCategories,
  photos, projectCategories, projects, skills, stats, steps, teachers,
} from './data.js'
import { useLang } from './LanguageContext.jsx'

function NewsCard({ item }) {
  const { t, tr } = useLang()
  return (
    <Link to={`/news/${item.id}`} className="card news-card">
      <div className="news-meta">
        <span className="tag">{tr(newsCategories[item.category])}</span>
        <time dateTime={item.date}>{formatDate(item.date, t.locale)}</time>
      </div>
      <h3>{tr(item.title)}</h3>
      <p>{tr(item.excerpt)}</p>
      <span className="more">{t.common.readMore}</span>
    </Link>
  )
}

function ProjectCard({ p }) {
  const { tr } = useLang()
  return (
    <article className="card project-card">
      <div className="project-cover" style={{ background: p.color }}>
        <span>{tr(projectCategories[p.category])}</span>
      </div>
      <div className="project-body">
        <h3>{tr(p.title)}</h3>
        <p>{tr(p.text)}</p>
      </div>
    </article>
  )
}

const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date))

// Карточка навыка: одинаковая на Главной и на странице «О направлении»
function SkillCard({ s }) {
  const { tr } = useLang()
  return (
    <div className="card skill-card">
      <div className="skill-icon">{s.icon}</div>
      <h3>{tr(s.title)}</h3>
      <p>{tr(s.text)}</p>
    </div>
  )
}

export function Home() {
  const { t, tr } = useLang()
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="eyebrow">{t.home.eyebrow}</span>
            <h1>{t.home.title} <span className="accent">{t.home.titleAccent}</span></h1>
            <p className="lead">{t.home.lead}</p>
            <div className="hero-actions">
              <Link to="/contacts" className="btn">{t.common.askQuestion}</Link>
              <Link to="/about" className="btn btn-outline">{t.nav.about}</Link>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-photo"
              src={photos.students.src}
              alt={tr(photos.students.alt)}
              width="1200"
              height="800"
            />
            {/* Плашки — украшение, программам для незрячих их читать не нужно */}
            <div className="bubble b1" aria-hidden="true">{t.home.bubbles[0]}</div>
            <div className="bubble b2" aria-hidden="true">{t.home.bubbles[1]}</div>
            <div className="bubble b3" aria-hidden="true">{t.home.bubbles[2]}</div>
            <Mascot />
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container stats">
          {stats.map((s) => (
            <div key={s.label.ru} className="stat">
              <div className="stat-value"><Counter value={s.value} suffix={s.suffix} /></div>
              <div className="stat-label">{tr(s.label)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">{t.home.skillsTitle}</h2>
          <div className="grid grid-3">
            {skills.map((s) => <SkillCard key={s.title.ru} s={s} />)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">{t.home.projectsTitle}</h2>
            <Link to="/projects" className="more">{t.home.allProjects}</Link>
          </div>
          <div className="grid grid-3">
            {projects.slice(0, 3).map((p) => <ProjectCard key={p.title.ru} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">{t.home.newsTitle}</h2>
            <Link to="/news" className="more">{t.home.allNews}</Link>
          </div>
          <div className="grid grid-3">
            {sortedNews.slice(0, 3).map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <h2 className="section-title">{t.home.faqTitle}</h2>
          <Accordion items={faq} />
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

export function About() {
  const { t, tr } = useLang()
  return (
    <>
      <PageHeader title={t.about.title} text={t.about.text} />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>{t.about.whatTitle}</h2>
            <p>{t.about.whatText1}</p>
            <p>{t.about.whatText2}</p>
          </div>
          <div>
            <img
              className="photo"
              src={photos.classroom.src}
              alt={tr(photos.classroom.alt)}
              width="1200"
              height="800"
              loading="lazy"
            />
            <div className="card highlight">
              <h3>{t.about.summaryTitle}</h3>
              <ul className="check-list">
                {t.about.summary.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2 className="section-title">{t.about.whyTitle}</h2>
          <div className="grid grid-3">
            {t.about.why.map((w) => (
              <div key={w.title} className="card"><h3>{w.title}</h3><p>{w.text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t.about.skillsTitle}</h2>
          <div className="grid grid-3">
            {skills.map((s) => <SkillCard key={s.title.ru} s={s} />)}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

export function Curriculum() {
  const { t, tr } = useLang()
  return (
    <>
      <PageHeader title={t.curriculum.title} text={t.curriculum.text} />
      <section className="section">
        <div className="container timeline">
          {curriculum.map((c) => (
            <div key={c.year.ru} className="timeline-item">
              <div className="timeline-dot">{c.step}</div>
              <div className="card">
                <div className="timeline-head">
                  <h3>{tr(c.year)}</h3>
                  <span className="tag">{tr(c.focus)}</span>
                </div>
                <ul className="subject-list">
                  {tr(c.subjects).map((s) => <li key={s}>{s}</li>)}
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

// Инициалы для кружка: первая буква первого и последнего слова.
// 'Nurkasymov U.' → 'NU', 'Ulanov Eldar' → 'UE'
function getInitials(name) {
  const words = name.split(' ')
  return words[0][0] + words[words.length - 1][0]
}

export function Teachers() {
  const { t, tr } = useLang()
  return (
    <>
      <PageHeader title={t.teachers.title} text={t.teachers.text} />
      <section className="section">
        <div className="container grid grid-3">
          {teachers.map((teacher) => (
            <div key={teacher.name} className="card teacher-card">
              <div className="avatar">{getInitials(teacher.name)}</div>
              <h3>{teacher.name}</h3>
              <p>{tr(teacher.subjects)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export function Career() {
  const { t, tr } = useLang()
  return (
    <>
      <PageHeader title={t.career.title} text={t.career.text} />
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t.career.professionsTitle}</h2>
          <div className="grid grid-3">
            {careers.map((c) => (
              <div key={c.title.ru} className="card career-card">
                <h3>{tr(c.title)}</h3>
                <p>{tr(c.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2 className="section-title">{t.career.pathTitle}</h2>
          <div className="steps">
            {steps.map((s, i) => (
              <div key={s.title.ru} className="step">
                <div className="step-num">{i + 1}</div>
                <h3>{tr(s.title)}</h3>
                <p>{tr(s.text)}</p>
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
  const { t } = useLang()
  // В category хранится ключ ('all', 'smm', ...), поэтому фильтр работает на любом языке
  const [category, setCategory] = useState('all')
  const list = category === 'all' ? projects : projects.filter((p) => p.category === category)
  return (
    <>
      <PageHeader title={t.projects.title} text={t.projects.text} />
      <section className="section">
        <div className="container">
          <Filter options={projectCategories} active={category} onChange={setCategory} />
          <div className="grid grid-3">
            {list.map((p) => <ProjectCard key={p.title.ru} p={p} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export function Cases() {
  const { t, tr } = useLang()
  return (
    <>
      <PageHeader title={t.cases.title} text={t.cases.text} />
      <section className="section">
        <div className="container case-list">
          {cases.map((c) => (
            <article key={c.title.ru} className="card case-card">
              <div className="muted small">{t.cases.client} {tr(c.client)}</div>
              <h2>{tr(c.title)}</h2>
              <div className="case-grid">
                <div><h4>{t.cases.problem}</h4><p>{tr(c.problem)}</p></div>
                <div><h4>{t.cases.solution}</h4><p>{tr(c.solution)}</p></div>
                <div className="case-result"><h4>{t.cases.result}</h4><p>{tr(c.result)}</p></div>
              </div>
              <div className="tags">
                {tr(c.tags).map((tag) => <span key={tag} className="tag">{tag}</span>)}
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
  const { t } = useLang()
  const [category, setCategory] = useState('all')
  const list = category === 'all' ? sortedNews : sortedNews.filter((n) => n.category === category)
  return (
    <>
      <PageHeader title={t.news.title} text={t.news.text} />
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
  const { t, tr } = useLang()
  const { id } = useParams()
  const item = news.find((n) => n.id === id)
  if (!item) return <NotFound />
  const others = sortedNews.filter((n) => n.id !== id).slice(0, 3)
  return (
    <>
      <section className="page-header">
        <div className="container narrow">
          <Link to="/news" className="back">{t.news.back}</Link>
          <div className="news-meta">
            <span className="tag">{tr(newsCategories[item.category])}</span>
            <time dateTime={item.date}>{formatDate(item.date, t.locale)}</time>
          </div>
          <h1>{tr(item.title)}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container narrow article">
          {tr(item.body).map((p) => <p key={p}>{p}</p>)}
          {/* Ссылка на пост в Instagram колледжа, открывается в новой вкладке */}
          <a className="btn btn-outline" href={item.instagram} target="_blank" rel="noopener noreferrer">
            {t.news.instagram}
          </a>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2 className="section-title">{t.news.other}</h2>
          <div className="grid grid-3">
            {others.map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>
    </>
  )
}

const emptyForm = { name: '', email: '', phone: '', topic: '', message: '' }

// Запоминаем только, В КАКОМ поле ошибка (true). Сам текст ошибки берём
// из словаря при выводе — так он сменится, если пользователь переключит язык.
function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = true
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = true
  if (form.phone.trim() && !/^\+?[\d\s()-]{9,}$/.test(form.phone.trim())) errors.phone = true
  if (!form.topic) errors.topic = true
  if (form.message.trim().length < 10) errors.message = true
  return errors
}

// Ключи тем: значение в форме не зависит от языка, меняется только подпись
const topicKeys = ['admission', 'study', 'career', 'other']

export function Contacts() {
  const { t, tr } = useLang()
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

  const field = (name, props = {}) => (
    <label className={errors[name] ? 'field has-error' : 'field'}>
      <span>{t.contacts.form[name]}</span>
      <input name={name} value={form[name]} onChange={update} aria-invalid={!!errors[name]} {...props} />
      {errors[name] && <small className="error">{t.contacts.errors[name]}</small>}
    </label>
  )

  return (
    <>
      <PageHeader title={t.contacts.title} text={t.contacts.text} />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>{t.contacts.howTitle}</h2>
            <ul className="contact-list">
              <li><strong>{t.contacts.address}</strong>{tr(contacts.address)}</li>
              <li><strong>{t.contacts.phone}</strong><a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a></li>
              <li><strong>{t.contacts.social}</strong><ContactButtons /></li>
            </ul>
            <Map />
            <h3 className="faq-title">{t.contacts.faqTitle}</h3>
            <Accordion items={faq} />
          </div>
          <div className="card form-card">
            {sent ? (
              <div className="success" role="status">
                <div className="success-icon">✓</div>
                <h3>{t.contacts.success.title}</h3>
                <p>{t.contacts.success.text}</p>
                <button className="btn" onClick={() => setSent(false)}>{t.contacts.success.again}</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3>{t.contacts.form.title}</h3>
                {field('name', { autoComplete: 'name' })}
                {field('email', { type: 'email', autoComplete: 'email' })}
                {field('phone', { type: 'tel', autoComplete: 'tel', placeholder: '+996 ...' })}
                <label className={errors.topic ? 'field has-error' : 'field'}>
                  <span>{t.contacts.form.topic}</span>
                  <select name="topic" value={form.topic} onChange={update} aria-invalid={!!errors.topic}>
                    <option value="">{t.contacts.form.chooseTopic}</option>
                    {topicKeys.map((key) => (
                      <option key={key} value={key}>{t.contacts.topics[key]}</option>
                    ))}
                  </select>
                  {errors.topic && <small className="error">{t.contacts.errors.topic}</small>}
                </label>
                <label className={errors.message ? 'field has-error' : 'field'}>
                  <span>{t.contacts.form.message}</span>
                  <textarea name="message" rows="5" value={form.message} onChange={update} aria-invalid={!!errors.message} />
                  {errors.message && <small className="error">{t.contacts.errors.message}</small>}
                </label>
                <button type="submit" className="btn btn-block">{t.contacts.form.submit}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  const { t } = useLang()
  return (
    <section className="section not-found">
      <div className="container narrow">
        <h1>404</h1>
        <p>{t.notFound.text}</p>
        <Link to="/" className="btn">{t.notFound.home}</Link>
      </div>
    </section>
  )
}
