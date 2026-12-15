import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from './translations.js'

// Контекст — «общая переменная» для всех компонентов.
// Через него любой компонент узнаёт текущий язык, не передавая его через пропсы.
const LanguageContext = createContext(null)

// Берём язык, сохранённый в прошлый раз. Если его нет — русский.
function getSavedLang() {
  const saved = localStorage.getItem('lang')
  return translations[saved] ? saved : 'ru'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getSavedLang)

  // Когда язык меняется, запоминаем его и сообщаем браузеру язык страницы
  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  // t — тексты интерфейса на выбранном языке, например t.nav.home
  const t = translations[lang]

  // tr — достаёт текст на выбранном языке из данных data.js.
  // field выглядит так: { ru: '...', en: '...', ky: '...' }.
  // Если пришла обычная строка (например, телефон), возвращаем её как есть.
  const tr = (field) => (typeof field === 'string' ? field : field[lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LanguageContext.Provider>
  )
}

// Хук, чтобы в компонентах писать просто: const { t } = useLang()
// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  return useContext(LanguageContext)
}
