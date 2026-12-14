import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components.jsx'
import { LanguageProvider } from './LanguageContext.jsx'
import {
  About, Career, Cases, Contacts, Curriculum, Home, News, NewsItem, NotFound, Projects, Teachers,
} from './pages.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/career" element={<Career />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsItem />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}
