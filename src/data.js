// Весь контент сайта в одном месте. Учебный план, профессии, цифры и контакты — с сайта
// колледжа college.edu.kg, преподаватели — из списка колледжа, новости — из Instagram колледжа.
// Проекты и кейсы пока демонстрационные (TODO).
//
// Каждый текст — объект с тремя языками: { ru: '...', en: '...', ky: '...' }.
// В компонентах текст на нужном языке достаём функцией tr(): tr(item.title).
// Числа, даты, id, цвета и ключи категорий от языка не зависят и остаются как были.

// locale — язык даты, например 'ru-RU' или 'en-US' (берём из словаря: t.locale)
export function formatDate(iso, locale = 'ru-RU') {
  return new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
}

// Цифры с сайта колледжа college.edu.kg
export const stats = [
  { value: 3, suffix: '', label: { ru: 'года обучения (после 9 класса)', en: 'years of study (after grade 9)', ky: 'жыл окуу (9-класстан кийин)' } },
  { value: 120, suffix: '', label: { ru: 'мест в наборе', en: 'places in the intake', ky: 'кабыл алуудагы орун' } },
  { value: 62, suffix: '', label: { ru: 'компании-партнёра нанимают выпускников', en: 'partner companies hire graduates', ky: 'өнөктөш компания бүтүрүүчүлөрдү жумушка алат' } },
  { value: 87, suffix: '%', label: { ru: 'выпускников работают в течение 6 месяцев', en: 'of graduates are employed within 6 months', ky: 'бүтүрүүчүлөр 6 айдын ичинде жумушка орношот' } },
]

export const skills = [
  {
    icon: '📊',
    title: { ru: 'Аналитика', en: 'Analytics', ky: 'Аналитика' },
    text: {
      ru: 'Исследуем рынок, считаем метрики, работаем с Google Analytics и Excel.',
      en: 'We research the market, track metrics and work with Google Analytics and Excel.',
      ky: 'Рынокту изилдейбиз, метрикаларды эсептейбиз, Google Analytics жана Excel менен иштейбиз.',
    },
  },
  {
    icon: '📱',
    title: { ru: 'SMM и контент', en: 'SMM and content', ky: 'SMM жана контент' },
    text: {
      ru: 'Ведём соцсети, пишем тексты, снимаем Reels и строим контент-планы.',
      en: 'We run social media, write copy, shoot Reels and build content plans.',
      ky: 'Социалдык тармактарды жүргүзөбүз, текст жазабыз, Reels тартабыз жана контент-план түзөбүз.',
    },
  },
  {
    icon: '🎯',
    title: { ru: 'Реклама', en: 'Advertising', ky: 'Жарнама' },
    text: {
      ru: 'Запускаем таргет и контекст, считаем бюджет и окупаемость кампаний.',
      en: 'We launch targeted and search ads and calculate campaign budgets and payback.',
      ky: 'Таргеттик жана контексттик жарнама жүргүзөбүз, кампаниялардын бюджетин жана өзүн актоосун эсептейбиз.',
    },
  },
  {
    icon: '🎨',
    title: { ru: 'Бренд и дизайн', en: 'Brand and design', ky: 'Бренд жана дизайн' },
    text: {
      ru: 'Создаём фирменный стиль, работаем в Figma и Canva.',
      en: 'We create brand identities and work in Figma and Canva.',
      ky: 'Фирмалык стиль түзөбүз, Figma жана Canva программаларында иштейбиз.',
    },
  },
  {
    icon: '🤝',
    title: { ru: 'Продажи и коммуникации', en: 'Sales and communication', ky: 'Сатуу жана коммуникация' },
    text: {
      ru: 'Учимся вести переговоры, презентовать идеи и работать с клиентами.',
      en: 'We learn to negotiate, present ideas and work with clients.',
      ky: 'Сүйлөшүү жүргүзүүнү, идеяларды презентациялоону жана кардарлар менен иштөөнү үйрөнөбүз.',
    },
  },
  {
    icon: '🚀',
    title: { ru: 'Свой проект', en: 'Your own project', ky: 'Өз долбооруң' },
    text: {
      ru: 'Проходим путь от идеи до запуска собственного продукта или стартапа.',
      en: 'We go all the way from an idea to launching our own product or startup.',
      ky: 'Идеядан баштап өз продуктуңду же стартабыңды ишке киргизгенге чейинки жолду басып өтөбүз.',
    },
  },
]

// Учебный план с сайта колледжа: 4 семестра (совпадают с college.edu.kg/academics/marketing).
// Первым идёт подготовительный год — только для тех, кто поступает после 9 класса.
// step — что написано в кружке слева, subjects — список предметов на каждом языке
export const curriculum = [
  {
    step: '+1',
    year: { ru: 'Подготовительный год', en: 'Foundation year', ky: 'Даярдоо жылы' },
    focus: { ru: 'Для поступающих после 9 класса', en: 'For applicants after grade 9', ky: '9-класстан кийин тапшыргандар үчүн' },
    subjects: {
      ru: ['Общеобразовательные предметы'],
      en: ['General education subjects'],
      ky: ['Жалпы билим берүүчү предметтер'],
    },
  },
  {
    step: '1',
    year: { ru: 'Семестр 1', en: 'Semester 1', ky: '1-семестр' },
    focus: { ru: 'Основы', en: 'Fundamentals', ky: 'Негиздер' },
    subjects: {
      ru: ['Основы маркетинга', 'Копирайтинг', 'SMM', 'Английский для маркетинга'],
      en: ['Marketing Fundamentals', 'Copywriting', 'SMM', 'English for Marketing'],
      ky: ['Маркетингдин негиздери', 'Копирайтинг', 'SMM', 'Маркетинг үчүн англис тили'],
    },
  },
  {
    step: '2',
    year: { ru: 'Семестр 2', en: 'Semester 2', ky: '2-семестр' },
    focus: { ru: 'Цифровой маркетинг', en: 'Digital Marketing', ky: 'Санариптик маркетинг' },
    subjects: {
      ru: ['Performance-реклама', 'SEO и контент-маркетинг', 'Аналитика данных', 'Проект: кампания бренда'],
      en: ['Performance Advertising', 'SEO and Content Marketing', 'Data Analytics', 'Project: Brand Campaign'],
      ky: ['Performance-жарнама', 'SEO жана контент-маркетинг', 'Маалыматтарды талдоо', 'Долбоор: бренддин кампаниясы'],
    },
  },
  {
    step: '3',
    year: { ru: 'Семестр 3', en: 'Semester 3', ky: '3-семестр' },
    focus: { ru: 'Бренд', en: 'Brand', ky: 'Бренд' },
    subjects: {
      ru: ['Брендинг и позиционирование', 'Поведение потребителей', 'Медиапланирование', 'Email-маркетинг'],
      en: ['Branding and Positioning', 'Consumer Behavior', 'Media Planning', 'Email Marketing'],
      ky: ['Брендинг жана позициялоо', 'Керектөөчүлөрдүн жүрүм-туруму', 'Медиапландоо', 'Email-маркетинг'],
    },
  },
  {
    step: '4',
    year: { ru: 'Семестр 4', en: 'Semester 4', ky: '4-семестр' },
    focus: { ru: 'Индустрия', en: 'Industry', ky: 'Индустрия' },
    subjects: {
      ru: ['Стажировка у партнёра', 'Дипломный проект', 'Портфолио кампаний', 'Demo Day'],
      en: ['Internship at a Partner Company', 'Graduation Project', 'Campaign Portfolio', 'Demo Day'],
      ky: ['Өнөктөш компанияда стажировка', 'Дипломдук долбоор', 'Кампаниялар портфолиосу', 'Demo Day'],
    },
  },
]

// Преподаватели колледжа. Имя пишем латиницей, как в списке колледжа, поэтому это
// обычная строка: tr() возвращает её без изменений. Предметы — на трёх языках.
export const teachers = [
  { name: 'Nurkasymov U.', subjects: { ru: 'Финансы, денежное обращение и кредит; Финансовый учёт в управлении организацией', en: 'Finance, Money Circulation and Credit; Financial Accounting in Organizational Management', ky: 'Финансы, акча жүгүртүү жана кредит; Уюмду башкаруудагы финансылык эсеп' } },
  { name: 'Asanov T.', subjects: { ru: 'Экономическая теория', en: 'Economic Theory', ky: 'Экономикалык теория' } },
  { name: 'Bekbolotova M.', subjects: { ru: 'Психология', en: 'Psychology', ky: 'Психология' } },
  { name: 'Ulanov Eldar', subjects: { ru: 'Веб-программирование, ИИ-инструменты', en: 'Web Programming, AI Tools', ky: 'Веб-программалоо, ЖИ куралдары' } },
  { name: 'Zhumataeva Diana', subjects: { ru: 'Профессиональная математика, ИИ-инструменты', en: 'Professional Mathematics, AI Tools', ky: 'Кесиптик математика, ЖИ куралдары' } },
  { name: 'Berdibekova Aizada', subjects: { ru: 'Программирование на Python', en: 'Python Programming', ky: 'Python тилинде программалоо' } },
  { name: 'Shaidullaev N.', subjects: { ru: 'Программирование (Java)', en: 'Programming (Java)', ky: 'Программалоо (Java)' } },
  { name: 'Aibek uulu D.', subjects: { ru: 'Компьютерные сети, Операционные системы', en: 'Computer Networks, Operating Systems', ky: 'Компьютердик тармактар, Операциялык системалар' } },
  { name: 'Mazhitov D.', subjects: { ru: 'Основы информационной безопасности', en: 'Fundamentals of Information Security', ky: 'Маалыматтык коопсуздуктун негиздери' } },
  { name: 'Uysal Z.', subjects: { ru: 'Английский язык', en: 'English', ky: 'Англис тили' } },
  { name: 'Biygeldieva Zh.', subjects: { ru: 'Английский язык', en: 'English', ky: 'Англис тили' } },
  { name: 'Tentiev Zh.', subjects: { ru: 'Английский язык', en: 'English', ky: 'Англис тили' } },
  { name: 'Uyldasheva K.', subjects: { ru: 'Русский язык', en: 'Russian', ky: 'Орус тили' } },
  { name: 'Musaeva Ainura', subjects: { ru: 'Кыргызский язык', en: 'Kyrgyz', ky: 'Кыргыз тили' } },
  { name: 'Imangazieva Aida', subjects: { ru: 'Кыргызский язык', en: 'Kyrgyz', ky: 'Кыргыз тили' } },
  { name: 'Kydykova Akylai', subjects: { ru: 'College counseling (консультирование)', en: 'College counseling', ky: 'College counseling (кеңеш берүү)' } },
  { name: 'Abdyldaev B.', subjects: { ru: 'Физическая культура', en: 'Physical Education', ky: 'Дене тарбия' } },
]

// Профессии — как на сайте колледжа. Описание — коротко, чем занимается специалист.
export const careers = [
  {
    title: { ru: 'SMM-менеджер', en: 'SMM manager', ky: 'SMM-менеджер' },
    text: {
      ru: 'Ведёт соцсети бренда, придумывает контент и общается с аудиторией.',
      en: 'Runs a brand\'s social media, creates content and talks to the audience.',
      ky: 'Бренддин социалдык тармактарын жүргүзөт, контент ойлоп табат жана аудитория менен баарлашат.',
    },
  },
  {
    title: { ru: 'Performance-маркетолог', en: 'Performance marketer', ky: 'Performance-маркетолог' },
    text: {
      ru: 'Запускает рекламные кампании и отвечает за измеримый результат: заявки и продажи.',
      en: 'Runs ad campaigns and is responsible for measurable results: leads and sales.',
      ky: 'Жарнамалык кампанияларды жүргүзөт жана өлчөнүүчү натыйжа үчүн жооп берет: өтүнмөлөр жана сатуулар.',
    },
  },
  {
    title: { ru: 'Бренд-менеджер', en: 'Brand manager', ky: 'Бренд-менеджер' },
    text: {
      ru: 'Отвечает за образ бренда, упаковку, рекламные кампании и позиционирование.',
      en: 'Responsible for the brand image, packaging, ad campaigns and positioning.',
      ky: 'Бренддин образы, таңгагы, жарнамалык кампаниялары жана позициялоосу үчүн жооп берет.',
    },
  },
  {
    title: { ru: 'Контент-маркетолог', en: 'Content marketer', ky: 'Контент-маркетолог' },
    text: {
      ru: 'Пишет тексты, готовит визуал и строит контент-стратегию бренда.',
      en: 'Writes copy, prepares visuals and builds the brand\'s content strategy.',
      ky: 'Текст жазат, визуал даярдайт жана бренддин контент-стратегиясын түзөт.',
    },
  },
  {
    title: { ru: 'Маркетинг-аналитик', en: 'Marketing analyst', ky: 'Маркетинг-аналитик' },
    text: {
      ru: 'Разбирается в цифрах: откуда приходят клиенты и что приносит прибыль.',
      en: 'Understands the numbers: where customers come from and what brings profit.',
      ky: 'Сандарды түшүнөт: кардарлар кайдан келет жана эмне киреше алып келет.',
    },
  },
]

export const steps = [
  {
    title: { ru: 'Учёба', en: 'Study', ky: 'Окуу' },
    text: {
      ru: 'Практика с первого семестра: 70% обучения — реальные задачи.',
      en: 'Practice from the first semester: 70% of the program is real tasks.',
      ky: 'Биринчи семестрден баштап практика: окуунун 70% — чыныгы тапшырмалар.',
    },
  },
  {
    title: { ru: 'Практика', en: 'Internship', ky: 'Практика' },
    text: {
      ru: 'В 4-м семестре — стажировка в компании-партнёре.',
      en: 'In semester 4, an internship at a partner company.',
      ky: '4-семестрде өнөктөш компанияда стажировка.',
    },
  },
  {
    title: { ru: 'Портфолио', en: 'Portfolio', ky: 'Портфолио' },
    text: {
      ru: 'К выпуску у студента есть портфолио кампаний, которое можно показать работодателю.',
      en: 'By graduation, each student has a campaign portfolio to show employers.',
      ky: 'Бүтүргөнгө чейин студенттин иш берүүчүгө көрсөтө турган кампаниялар портфолиосу болот.',
    },
  },
  {
    title: { ru: 'Работа', en: 'Job', ky: 'Жумуш' },
    text: {
      ru: 'Дипломный проект и Demo Day — шанс познакомиться с будущими работодателями.',
      en: 'The graduation project and Demo Day are a chance to meet future employers.',
      ky: 'Дипломдук долбоор жана Demo Day — келечектеги иш берүүчүлөр менен таанышуу мүмкүнчүлүгү.',
    },
  },
]

// Категории проектов: ключ (smm, branding...) не меняется, меняется только подпись.
// В проектах ниже category — это ключ отсюда.
export const projectCategories = {
  all: { ru: 'Все', en: 'All', ky: 'Баары' },
  smm: { ru: 'SMM', en: 'SMM', ky: 'SMM' },
  branding: { ru: 'Брендинг', en: 'Branding', ky: 'Брендинг' },
  research: { ru: 'Исследования', en: 'Research', ky: 'Изилдөөлөр' },
  ads: { ru: 'Реклама', en: 'Advertising', ky: 'Жарнама' },
}

// TODO: заменить на реальные данные
export const projects = [
  {
    title: { ru: 'Ребрендинг кофейни «Зерно»', en: 'Rebranding of the Zerno coffee shop', ky: '«Зерно» кофейнясынын ребрендинги' },
    category: 'branding',
    text: {
      ru: 'Новый логотип, фирменные цвета и упаковка для небольшой кофейни.',
      en: 'A new logo, brand colors and packaging for a small coffee shop.',
      ky: 'Чакан кофейня үчүн жаңы логотип, фирмалык түстөр жана таңгак.',
    },
    color: '#f97362',
  },
  {
    title: { ru: 'Instagram для книжного магазина', en: 'Instagram for a bookstore', ky: 'Китеп дүкөнү үчүн Instagram' },
    category: 'smm',
    text: {
      ru: 'Контент-план на 3 месяца: аудитория аккаунта выросла в 2,5 раза.',
      en: 'A 3-month content plan: the account\'s audience grew 2.5 times.',
      ky: '3 айлык контент-план: аккаунттун аудиториясы 2,5 эсе өстү.',
    },
    color: '#6c5ce7',
  },
  {
    title: { ru: 'Опрос: как студенты выбирают колледж', en: 'Survey: how students choose a college', ky: 'Сурамжылоо: студенттер колледжди кантип тандашат' },
    category: 'research',
    text: {
      ru: 'Анкетирование 400 школьников и анализ ответов в Excel.',
      en: 'A survey of 400 school students and analysis of the answers in Excel.',
      ky: '400 окуучуну сурамжылоо жана жоопторду Excel\'де талдоо.',
    },
    color: '#00b894',
  },
  {
    title: { ru: 'Таргет для фитнес-студии', en: 'Targeted ads for a fitness studio', ky: 'Фитнес-студия үчүн таргет' },
    category: 'ads',
    text: {
      ru: 'Рекламная кампания в Instagram: 180 заявок за месяц.',
      en: 'An Instagram ad campaign: 180 leads in a month.',
      ky: 'Instagram\'дагы жарнамалык кампания: бир айда 180 өтүнмө.',
    },
    color: '#fdcb6e',
  },
  {
    title: { ru: 'TikTok для колледжа', en: 'TikTok for the college', ky: 'Колледж үчүн TikTok' },
    category: 'smm',
    text: {
      ru: 'Серия коротких видео о студенческой жизни: 1 млн просмотров.',
      en: 'A series of short videos about student life: 1 million views.',
      ky: 'Студенттик жашоо тууралуу кыска видеолор сериясы: 1 млн көрүү.',
    },
    color: '#e84393',
  },
  {
    title: { ru: 'Фирменный стиль эко-фестиваля', en: 'Brand identity for an eco festival', ky: 'Эко-фестивалдын фирмалык стили' },
    category: 'branding',
    text: {
      ru: 'Айдентика, афиши и мерч для городского фестиваля.',
      en: 'Identity, posters and merch for a city festival.',
      ky: 'Шаардык фестиваль үчүн айдентика, афишалар жана мерч.',
    },
    color: '#0984e3',
  },
  {
    title: { ru: 'Анализ рынка доставки еды', en: 'Food delivery market analysis', ky: 'Тамак жеткирүү рыногун талдоо' },
    category: 'research',
    text: {
      ru: 'Сравнение сервисов, портреты клиентов и рекомендации для стартапа.',
      en: 'A comparison of services, customer profiles and recommendations for a startup.',
      ky: 'Кызматтарды салыштыруу, кардарлардын портреттери жана стартап үчүн сунуштар.',
    },
    color: '#00cec9',
  },
  {
    title: { ru: 'Акция «Back to school»', en: 'Back to School campaign', ky: '«Back to school» акциясы' },
    category: 'ads',
    text: {
      ru: 'Офлайн- и онлайн-продвижение для магазина канцтоваров.',
      en: 'Offline and online promotion for a stationery store.',
      ky: 'Кеңсе буюмдары дүкөнү үчүн офлайн жана онлайн илгерилетүү.',
    },
    color: '#a29bfe',
  },
]

// TODO: заменить на реальные данные
export const cases = [
  {
    client: { ru: 'Семейная пекарня', en: 'Family bakery', ky: 'Үй-бүлөлүк наабайкана' },
    title: {
      ru: 'Как увеличить продажи на 40% без большого бюджета',
      en: 'How to grow sales by 40% without a big budget',
      ky: 'Чоң бюджетсиз сатууну 40% кантип көбөйтүү керек',
    },
    problem: {
      ru: 'Пекарня работала 10 лет, но о ней знали только жители соседних домов.',
      en: 'The bakery had been open for 10 years, but only people from the neighboring buildings knew about it.',
      ky: 'Наабайкана 10 жыл иштеген, бирок ал жөнүндө коңшу үйлөрдүн тургундары гана билишчү.',
    },
    solution: {
      ru: 'Студенты провели опрос покупателей, оформили карточку в 2ГИС, запустили Instagram и акцию «хлеб дня».',
      en: 'Students surveyed customers, set up a 2GIS listing, launched Instagram and a "bread of the day" promotion.',
      ky: 'Студенттер сатып алуучуларды сурамжылап, 2ГИСте карточка түзүштү, Instagram жана «күндүн наны» акциясын ишке киргизишти.',
    },
    result: {
      ru: '+40% к выручке за 3 месяца, 2 500 подписчиков.',
      en: '+40% revenue in 3 months, 2,500 followers.',
      ky: '3 айда киреше +40%, 2 500 жазылуучу.',
    },
    tags: {
      ru: ['Исследование', 'SMM', 'Локальный маркетинг'],
      en: ['Research', 'SMM', 'Local marketing'],
      ky: ['Изилдөө', 'SMM', 'Жергиликтүү маркетинг'],
    },
  },
  {
    client: { ru: 'IT-школа для детей', en: 'IT school for children', ky: 'Балдар үчүн IT-мектеп' },
    title: {
      ru: 'Снизили стоимость заявки в 2 раза',
      en: 'Cut the cost per lead in half',
      ky: 'Өтүнмөнүн баасын 2 эсе арзандаттык',
    },
    problem: {
      ru: 'Реклама приносила заявки, но каждая стоила слишком дорого.',
      en: 'Ads brought in leads, but each one cost too much.',
      ky: 'Жарнама өтүнмөлөрдү алып келчү, бирок ар бири өтө кымбатка турчу.',
    },
    solution: {
      ru: 'Переделали креативы, сузили аудиторию, добавили лид-форму и бесплатный пробный урок.',
      en: 'Reworked the creatives, narrowed the audience, added a lead form and a free trial lesson.',
      ky: 'Креативдерди кайра жасап, аудиторияны тарытып, лид-форма жана акысыз сынамык сабак коштук.',
    },
    result: {
      ru: 'Стоимость заявки снизилась с 600 до 290 сом.',
      en: 'The cost per lead dropped from 600 to 290 som.',
      ky: 'Өтүнмөнүн баасы 600 сомдон 290 сомго түштү.',
    },
    tags: {
      ru: ['Таргет', 'Аналитика'],
      en: ['Targeting', 'Analytics'],
      ky: ['Таргет', 'Аналитика'],
    },
  },
  {
    client: { ru: 'Магазин одежды местного бренда', en: 'Local clothing brand store', ky: 'Жергиликтүү бренддин кийим дүкөнү' },
    title: {
      ru: 'Новый фирменный стиль для молодой аудитории',
      en: 'A new brand identity for a young audience',
      ky: 'Жаш аудитория үчүн жаңы фирмалык стиль',
    },
    problem: {
      ru: 'Бренд выглядел устаревшим, молодые покупатели его не замечали.',
      en: 'The brand looked outdated and young shoppers did not notice it.',
      ky: 'Бренд эскирген көрүнчү, жаш сатып алуучулар аны байкашчу эмес.',
    },
    solution: {
      ru: 'Провели интервью с покупателями, разработали новый логотип, упаковку и визуал для соцсетей.',
      en: 'Interviewed customers and designed a new logo, packaging and social media visuals.',
      ky: 'Сатып алуучулар менен интервью өткөрүп, жаңы логотип, таңгак жана социалдык тармактар үчүн визуал иштеп чыктык.',
    },
    result: {
      ru: 'Средний возраст покупателя снизился с 38 до 26 лет.',
      en: 'The average customer age dropped from 38 to 26.',
      ky: 'Сатып алуучунун орточо жашы 38ден 26га чейин төмөндөдү.',
    },
    tags: {
      ru: ['Брендинг', 'Дизайн'],
      en: ['Branding', 'Design'],
      ky: ['Брендинг', 'Дизайн'],
    },
  },
]

// Категории новостей: так же, как у проектов, фильтруем по ключу
export const newsCategories = {
  all: { ru: 'Все', en: 'All', ky: 'Баары' },
  events: { ru: 'События', en: 'Events', ky: 'Иш-чаралар' },
  competitions: { ru: 'Олимпиады и конкурсы', en: 'Olympiads and contests', ky: 'Олимпиадалар жана сынактар' },
}

// Новости из Instagram колледжа @engineering.college.la.
// body — абзацы текста, instagram — ссылка для кнопки «Пост в Instagram».
export const news = [
  {
    id: 'ai-lecture',
    date: '2026-12-07',
    category: 'events',
    instagram: 'https://www.instagram.com/engineering.college.la/',
    title: {
      ru: 'Открытая лекция «Как превращать идеи в продукты с помощью ИИ»',
      en: 'Open lecture “How to turn ideas into products with AI”',
      ky: '«Идеяларды ЖИнин жардамы менен продуктуларга кантип айландыруу керек» ачык лекциясы',
    },
    excerpt: {
      ru: 'Зухра Акылбек кызы рассказала, как с помощью ИИ и вайбкодинга быстро превращать идеи в работающие продукты.',
      en: 'Zukhra Akylbek kyzy explained how to quickly turn ideas into working products with AI and vibe coding.',
      ky: 'Зухра Акылбек кызы ЖИ жана вайбкодинг аркылуу идеяларды иштеген продуктуларга тез айландыруу жөнүндө айтып берди.',
    },
    body: {
      ru: [
        '8 декабря в 12:00 в аудитории 403 Инженерного колледжа прошла открытая лекция Зухры Акылбек кызы — AI Product Engineer, AI-консультанта и ментора по созданию цифровых продуктов.',
        'Она больше 3 лет работает в продуктовой разработке, обучила вайбкодингу и AI-инструментам более 200 студентов и победила в 8+ хакатонах.',
        'На лекции рассказали, как с помощью ИИ и вайбкодинга быстро превращать идеи в работающие продукты, даже без большого опыта в программировании. Приглашались все студенты и преподаватели.',
      ],
      en: [
        'On December 8 at 12:00, room 403 of the Engineering College hosted an open lecture by Zukhra Akylbek kyzy, an AI Product Engineer, AI consultant and mentor in building digital products.',
        'She has worked in product development for more than 3 years, has taught vibe coding and AI tools to over 200 students and has won 8+ hackathons.',
        'The lecture showed how to use AI and vibe coding to quickly turn ideas into working products, even without much programming experience. All students and teachers were invited.',
      ],
      ky: [
        '8-декабрда саат 12:00дө Инженердик колледждин 403-аудиториясында AI Product Engineer, AI-консультант жана санариптик продуктуларды түзүү боюнча ментор Зухра Акылбек кызынын ачык лекциясы өттү.',
        'Ал продуктуларды иштеп чыгууда 3 жылдан ашык иштейт, 200дөн ашык студентке вайбкодингди жана AI-куралдарды үйрөткөн жана 8+ хакатондо жеңген.',
        'Лекцияда программалоо боюнча чоң тажрыйба жок болсо да, ЖИ жана вайбкодингдин жардамы менен идеяларды иштеген продуктуларга кантип тез айландырууга болору айтылды. Бардык студенттер жана мугалимдер чакырылган.',
      ],
    },
  },
  {
    id: 'malaysia-education-fair',
    date: '2026-11-25',
    category: 'events',
    instagram: 'https://www.instagram.com/engineering.college.la/',
    title: {
      ru: 'Выставка «Образование в Малайзии»',
      en: '“Education in Malaysia” fair',
      ky: '«Малайзиядагы билим берүү» көргөзмөсү',
    },
    excerpt: {
      ru: 'Представители университетов Малайзии рассказали студентам о возможностях учёбы за рубежом.',
      en: 'Representatives of Malaysian universities told students about opportunities to study abroad.',
      ky: 'Малайзиянын университеттеринин өкүлдөрү студенттерге чет өлкөдө окуу мүмкүнчүлүктөрү жөнүндө айтып беришти.',
    },
    body: {
      ru: [
        '25 ноября 2026 года в Engineering College LA прошла встреча с участием SECOM и представителей университетов Малайзии из QS World University Rankings 2027.',
        'Свои программы представили Monash University Malaysia, University of Nottingham Malaysia, Universiti Teknologi PETRONAS, Taylor\'s University, Swinburne University of Technology Sarawak, Sunway University, INTI International University и Le Cordon Bleu Malaysia.',
        'Студенты узнали о возможностях учёбы за рубежом.',
      ],
      en: [
        'On November 25, 2026, Engineering College LA hosted a meeting with SECOM and representatives of Malaysian universities from the QS World University Rankings 2027.',
        'Monash University Malaysia, University of Nottingham Malaysia, Universiti Teknologi PETRONAS, Taylor\'s University, Swinburne University of Technology Sarawak, Sunway University, INTI International University and Le Cordon Bleu Malaysia presented their programs.',
        'Students learned about opportunities to study abroad.',
      ],
      ky: [
        '2026-жылдын 25-ноябрында Engineering College LAда SECOM жана QS World University Rankings 2027 рейтингине кирген Малайзия университеттеринин өкүлдөрү катышкан жолугушуу өттү.',
        'Өз программаларын Monash University Malaysia, University of Nottingham Malaysia, Universiti Teknologi PETRONAS, Taylor\'s University, Swinburne University of Technology Sarawak, Sunway University, INTI International University жана Le Cordon Bleu Malaysia тааныштырды.',
        'Студенттер чет өлкөдө окуу мүмкүнчүлүктөрү жөнүндө билишти.',
      ],
    },
  },
  {
    id: 'math-olympiad',
    date: '2026-10-22',
    category: 'competitions',
    instagram: 'https://www.instagram.com/engineering.college.la/',
    title: {
      ru: 'Республиканская олимпиада по математике для 8–9 классов',
      en: 'National math olympiad for grades 8–9',
      ky: '8–9-класстар үчүн математика боюнча республикалык олимпиада',
    },
    excerpt: {
      ru: 'Два тура, ноутбук за первое место и сертификаты всем участникам.',
      en: 'Two rounds, a laptop for first place and certificates for all participants.',
      ky: 'Эки тур, биринчи орун үчүн ноутбук жана бардык катышуучуларга сертификаттар.',
    },
    body: {
      ru: [
        'Инженерный колледж проводит республиканскую олимпиаду по математике для учеников 8–9 классов. Олимпиада проходит в 2 тура: первый — онлайн, финал — офлайн в колледже.',
        'Призы: 1 место — ноутбук, 2 место — смартфон, 3 место — наушники. Учителя победителей получают денежные призы, финалисты — подарки, все участники — сертификаты, победители — грамоты.',
        'Участие — 990 сом, регистрация до 25 ноября, ссылка в профиле Instagram колледжа.',
      ],
      en: [
        'The Engineering College is holding a national math olympiad for students in grades 8–9. The olympiad has 2 rounds: the first is online, and the final is offline at the college.',
        'Prizes: 1st place gets a laptop, 2nd place a smartphone, 3rd place headphones. The winners\' teachers receive cash prizes, finalists get gifts, all participants get certificates and the winners get diplomas.',
        'The entry fee is 990 som. Registration is open until November 25; the link is in the college\'s Instagram profile.',
      ],
      ky: [
        'Инженердик колледж 8–9-класстардын окуучулары үчүн математика боюнча республикалык олимпиада өткөрөт. Олимпиада 2 турдан турат: биринчиси — онлайн, финалы — колледжде офлайн.',
        'Байгелер: 1-орун — ноутбук, 2-орун — смартфон, 3-орун — кулакчын. Жеңүүчүлөрдүн мугалимдери акчалай сыйлык, финалисттер — белек, бардык катышуучулар — сертификат, жеңүүчүлөр — грамота алышат.',
        'Катышуу — 990 сом, каттоо 25-ноябрга чейин, шилтеме колледждин Instagram профилинде.',
      ],
    },
  },
  {
    id: 'enactus-chess-cup',
    date: '2026-10-17',
    category: 'events',
    instagram: 'https://www.instagram.com/engineering.college.la/',
    title: {
      ru: 'Enactus Chess Cup 2026 — турнир по шахматам',
      en: 'Enactus Chess Cup 2026 chess tournament',
      ky: 'Enactus Chess Cup 2026 — шахмат боюнча турнир',
    },
    excerpt: {
      ru: 'Онлайн-отбор на Lichess и офлайн-финал в колледже в двух лигах: любительской и профессиональной.',
      en: 'An online qualifier on Lichess and an offline final at the college in two leagues: amateur and professional.',
      ky: 'Lichessте онлайн тандоо жана колледжде офлайн финал, эки лигада: ышкыбоз жана профессионал.',
    },
    body: {
      ru: [
        'Enactus Engineering College пригласил всех желающих на шахматный турнир Enactus Chess Cup 2026.',
        '22 октября в 17:00 прошёл онлайн-отбор на платформе Lichess, 23 октября в 17:00 — офлайн-финал в Engineering College.',
        'Были две лиги: любительская и профессиональная. Четыре лучших игрока каждой лиги прошли в финал. Призы — денежный приз и грамота, регистрационный взнос — 150 сом.',
      ],
      en: [
        'Enactus Engineering College invited everyone to the Enactus Chess Cup 2026 chess tournament.',
        'The online qualifier took place on Lichess on October 22 at 17:00, and the offline final was held at Engineering College on October 23 at 17:00.',
        'There were two leagues: amateur and professional. The top four players of each league reached the final. The prizes were a cash prize and a diploma; the registration fee was 150 som.',
      ],
      ky: [
        'Enactus Engineering College каалагандардын баарын Enactus Chess Cup 2026 шахмат турнирине чакырды.',
        '22-октябрда саат 17:00дө Lichess платформасында онлайн тандоо, 23-октябрда саат 17:00дө Engineering Collegeде офлайн финал өттү.',
        'Эки лига болду: ышкыбоз жана профессионал. Ар бир лиганын эң мыкты төрт оюнчусу финалга чыкты. Байге — акчалай сыйлык жана грамота, каттоо төлөмү — 150 сом.',
      ],
    },
  },
]

export const faq = [
  {
    q: { ru: 'Кто может поступить на направление?', en: 'Who can apply to the program?', ky: 'Багытка ким тапшыра алат?' },
    a: {
      ru: 'Выпускники 9 и 11 классов. После 9 класса обучение длится 3 года, после 11 класса — 2 года. Специальной подготовки не нужно — всему научим с нуля.',
      en: 'Graduates of grades 9 and 11. After grade 9 the program takes 3 years, after grade 11 it takes 2 years. No special preparation is needed: we will teach you everything from scratch.',
      ky: '9 жана 11-класстардын бүтүрүүчүлөрү. 9-класстан кийин окуу 3 жыл, 11-класстан кийин 2 жыл созулат. Атайын даярдык керек эмес — баарын нөлдөн үйрөтөбүз.',
    },
  },
  {
    q: { ru: 'Сколько длится обучение?', en: 'How long does the program take?', ky: 'Окуу канча убакытка созулат?' },
    a: {
      ru: '3 года после 9 класса, 2 года после 11 класса. Очно, в Бишкеке.',
      en: '3 years after grade 9, 2 years after grade 11. Full-time, in Bishkek.',
      ky: '9-класстан кийин 3 жыл, 11-класстан кийин 2 жыл. Күндүзгү, Бишкекте.',
    },
  },
  {
    q: { ru: 'Какой документ я получу?', en: 'What document will I receive?', ky: 'Кандай документ алам?' },
    a: {
      ru: 'Диплом государственного образца.',
      en: 'A state-recognized diploma.',
      ky: 'Мамлекеттик үлгүдөгү диплом.',
    },
  },
  {
    q: { ru: 'Будет ли практика в компаниях?', en: 'Will there be internships at companies?', ky: 'Компанияларда практика болобу?' },
    a: {
      ru: 'Да. Практика занимает 70% обучения, а в 4-м семестре — стажировка в компании-партнёре.',
      en: 'Yes. Practice makes up 70% of the program, and in semester 4 you do an internship at a partner company.',
      ky: 'Ооба. Практика окуунун 70% түзөт, ал эми 4-семестрде өнөктөш компанияда стажировка өтөсүз.',
    },
  },
  {
    q: { ru: 'Можно ли потом поступить в университет?', en: 'Can I go to university afterwards?', ky: 'Кийин университетке тапшырса болобу?' },
    a: {
      ru: 'Да, выпускники могут продолжить обучение в вузе, часто по сокращённой программе.',
      en: 'Yes, graduates can continue their studies at a university, often on a shortened program.',
      ky: 'Ооба, бүтүрүүчүлөр окуусун жогорку окуу жайда, көбүнчө кыскартылган программа менен уланта алышат.',
    },
  },
]

// Контакты с сайта колледжа college.edu.kg.
// Телефон и ссылки одинаковые на всех языках, поэтому это обычные строки.
export const contacts = {
  address: {
    ru: 'Сухэ Батора 23, Бишкек',
    en: '23 Sukhe-Bator St., Bishkek',
    ky: 'Сухэ-Батор көчөсү, 23, Бишкек',
  },
  // Адрес для карты Google
  mapQuery: 'Сухэ Батора 23, Бишкек',
  phone: '+996 226 14 22 22',
  // Кнопки в шапке: чат WhatsApp и страница Instagram
  whatsapp: 'https://wa.me/996226142222',
  instagram: { name: '@engineering.college.la', url: 'https://www.instagram.com/engineering.college.la/' },
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/engineering.college.la/' },
    { name: 'WhatsApp', url: 'https://api.whatsapp.com/send?phone=996226142222' },
  ],
}

// Фотографии с официального сайта колледжа college.edu.kg (уменьшены до ширины 1200px).
// alt — описание фото на трёх языках: его читают программы для незрячих
// и его видно, если картинка не загрузилась.
export const photos = {
  students: {
    src: '/images/students.jpg',
    alt: {
      ru: 'Трое студентов колледжа с ноутбуком и книгами в коридоре',
      en: 'Three college students with a laptop and books in a hallway',
      ky: 'Колледждин үч студенти коридордо ноутбук жана китептер менен',
    },
  },
  classroom: {
    src: '/images/classroom.jpg',
    alt: {
      ru: 'Студенты работают за ноутбуками на занятии',
      en: 'Students working on laptops in class',
      ky: 'Студенттер сабакта ноутбуктарда иштеп жатышат',
    },
  },
  campus: {
    src: '/images/campus.jpg',
    alt: {
      ru: 'Студенты с ноутбуками в коридоре колледжа',
      en: 'Students with laptops in the college hallway',
      ky: 'Колледждин коридорунда ноутбук көтөргөн студенттер',
    },
  },
  teamwork: {
    src: '/images/teamwork.jpg',
    alt: {
      ru: 'Двое студентов вместе работают за ноутбуками',
      en: 'Two students working together on laptops',
      ky: 'Эки студент ноутбуктарда чогуу иштеп жатышат',
    },
  },
}
