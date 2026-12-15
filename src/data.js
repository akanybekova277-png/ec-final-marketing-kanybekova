// Весь контент сайта в одном месте. Учебный план, профессии, цифры и контакты — с сайта
// колледжа college.edu.kg. Преподаватели, проекты, кейсы и новости пока демонстрационные (TODO).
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
  { value: 2, suffix: '', label: { ru: 'года обучения', en: 'years of study', ky: 'жыл окуу' } },
  { value: 120, suffix: '', label: { ru: 'мест в наборе 2026 года', en: 'places in the 2026 intake', ky: '2026-жылкы кабыл алуудагы орун' } },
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
  // TODO: уточнить у колледжа — на college.edu.kg нет подготовительного года (написано только «Выпускники 9 или 11 класса»)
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

// TODO: заменить на реальные данные
export const teachers = [
  {
    name: { ru: 'Преподаватель 1', en: 'Teacher 1', ky: 'Мугалим 1' },
    initials: { ru: 'П1', en: 'T1', ky: 'М1' },
    role: { ru: 'Руководитель направления', en: 'Head of the program', ky: 'Багыттын жетекчиси' },
    subjects: { ru: 'Стратегический маркетинг, брендинг', en: 'Strategic marketing, branding', ky: 'Стратегиялык маркетинг, брендинг' },
    exp: { ru: '12 лет в FMCG-маркетинге', en: '12 years in FMCG marketing', ky: 'FMCG-маркетингде 12 жыл' },
  },
  {
    name: { ru: 'Преподаватель 2', en: 'Teacher 2', ky: 'Мугалим 2' },
    initials: { ru: 'П2', en: 'T2', ky: 'М2' },
    role: { ru: 'Преподаватель', en: 'Teacher', ky: 'Мугалим' },
    subjects: { ru: 'Таргетированная реклама, веб-аналитика', en: 'Targeted advertising, web analytics', ky: 'Таргеттелген жарнама, веб-аналитика' },
    exp: { ru: 'Руководитель digital-агентства', en: 'Head of a digital agency', ky: 'Digital-агенттиктин жетекчиси' },
  },
  {
    name: { ru: 'Преподаватель 3', en: 'Teacher 3', ky: 'Мугалим 3' },
    initials: { ru: 'П3', en: 'T3', ky: 'М3' },
    role: { ru: 'Преподаватель', en: 'Teacher', ky: 'Мугалим' },
    subjects: { ru: 'Маркетинговые исследования, статистика', en: 'Marketing research, statistics', ky: 'Маркетингдик изилдөөлөр, статистика' },
    exp: { ru: 'Кандидат экономических наук', en: 'PhD in Economics', ky: 'Экономика илимдеринин кандидаты' },
  },
  {
    name: { ru: 'Преподаватель 4', en: 'Teacher 4', ky: 'Мугалим 4' },
    initials: { ru: 'П4', en: 'T4', ky: 'М4' },
    role: { ru: 'Преподаватель', en: 'Teacher', ky: 'Мугалим' },
    subjects: { ru: 'SMM, контент-маркетинг', en: 'SMM, content marketing', ky: 'SMM, контент-маркетинг' },
    exp: { ru: 'Вёл соцсети для 40+ брендов', en: 'Has run social media for 40+ brands', ky: '40тан ашык бренддин социалдык тармактарын жүргүзгөн' },
  },
  {
    name: { ru: 'Преподаватель 5', en: 'Teacher 5', ky: 'Мугалим 5' },
    initials: { ru: 'П5', en: 'T5', ky: 'М5' },
    role: { ru: 'Преподаватель', en: 'Teacher', ky: 'Мугалим' },
    subjects: { ru: 'Графический дизайн, копирайтинг', en: 'Graphic design, copywriting', ky: 'Графикалык дизайн, копирайтинг' },
    exp: { ru: 'Арт-директор, 8 лет в рекламе', en: 'Art director, 8 years in advertising', ky: 'Арт-директор, жарнамада 8 жыл' },
  },
  {
    name: { ru: 'Преподаватель 6', en: 'Teacher 6', ky: 'Мугалим 6' },
    initials: { ru: 'П6', en: 'T6', ky: 'М6' },
    role: { ru: 'Наставник проектов', en: 'Project mentor', ky: 'Долбоорлордун насаатчысы' },
    subjects: { ru: 'Предпринимательство, управление проектами', en: 'Entrepreneurship, project management', ky: 'Ишкердик, долбоорлорду башкаруу' },
    exp: { ru: 'Основатель двух стартапов', en: 'Founder of two startups', ky: 'Эки стартаптын негиздөөчүсү' },
  },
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
    year: 2026,
    team: { ru: '3 курс', en: 'Year 3', ky: '3-курс' },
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
    year: 2026,
    team: { ru: '2 курс', en: 'Year 2', ky: '2-курс' },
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
    year: 2025,
    team: { ru: '2 курс', en: 'Year 2', ky: '2-курс' },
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
    year: 2026,
    team: { ru: '3 курс', en: 'Year 3', ky: '3-курс' },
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
    year: 2025,
    team: { ru: '1–3 курс', en: 'Years 1–3', ky: '1–3-курстар' },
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
    year: 2025,
    team: { ru: '4 курс', en: 'Year 4', ky: '4-курс' },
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
    year: 2026,
    team: { ru: '4 курс', en: 'Year 4', ky: '4-курс' },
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
    year: 2025,
    team: { ru: '3 курс', en: 'Year 3', ky: '3-курс' },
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
  achievements: { ru: 'Достижения', en: 'Achievements', ky: 'Жетишкендиктер' },
  admission: { ru: 'Поступление', en: 'Admission', ky: 'Тапшыруу' },
}

// TODO: заменить на реальные данные
export const news = [
  {
    id: 'marketing-week-2026',
    date: '2026-11-20',
    category: 'events',
    title: { ru: 'Неделя маркетинга в колледже', en: 'Marketing Week at the college', ky: 'Колледжде маркетинг жумалыгы' },
    excerpt: {
      ru: 'Пять дней мастер-классов от практиков digital-агентств и брендов.',
      en: 'Five days of workshops by practitioners from digital agencies and brands.',
      ky: 'Digital-агенттиктердин жана бренддердин практиктеринен беш күндүк мастер-класстар.',
    },
    body: {
      ru: [
        'С 16 по 20 ноября на направлении прошла Неделя маркетинга. Каждый день студенты встречались с практиками: специалистами по рекламе, дизайнерами и основателями брендов.',
        'Участники разобрали реальные рекламные кампании, попробовали себя в роли таргетолога и защитили мини-проекты перед гостями.',
        'Лучшие команды получили приглашения на стажировку в компании-партнёры.',
      ],
      en: [
        'From November 16 to 20, the program held Marketing Week. Every day students met practitioners: advertising specialists, designers and brand founders.',
        'Participants analyzed real ad campaigns, tried themselves as targeting specialists and presented mini-projects to the guests.',
        'The best teams were invited to internships at partner companies.',
      ],
      ky: [
        '16–20-ноябрда багытта Маркетинг жумалыгы өттү. Студенттер күн сайын практиктер менен жолугушту: жарнама адистери, дизайнерлер жана бренддердин негиздөөчүлөрү.',
        'Катышуучулар чыныгы жарнамалык кампанияларды талдап, таргетолог ролунда өздөрүн сынап көрүштү жана мини-долбоорлорун коноктордун алдында коргошту.',
        'Мыкты командалар өнөктөш компанияларга стажировкага чакыруу алышты.',
      ],
    },
  },
  {
    id: 'case-cup-win',
    date: '2026-10-05',
    category: 'achievements',
    title: {
      ru: 'Студенты заняли 1 место в кейс-чемпионате',
      en: 'Students win 1st place in a case championship',
      ky: 'Студенттер кейс-чемпионатта 1-орунду алышты',
    },
    excerpt: {
      ru: 'Команда 3 курса победила в городском чемпионате по маркетинговым кейсам.',
      en: 'A team of third-year students won the city marketing case championship.',
      ky: '3-курстун командасы маркетингдик кейстер боюнча шаардык чемпионатта жеңди.',
    },
    body: {
      ru: [
        'Команда из четырёх студентов 3 курса заняла первое место в городском кейс-чемпионате среди колледжей и вузов.',
        'За 48 часов ребята разработали стратегию продвижения нового продукта для местной компании и защитили её перед жюри.',
        'Поздравляем победителей и их наставника!',
      ],
      en: [
        'A team of four third-year students took first place in the city case championship among colleges and universities.',
        'In 48 hours they developed a promotion strategy for a local company\'s new product and presented it to the jury.',
        'Congratulations to the winners and their mentor!',
      ],
      ky: [
        '3-курстун төрт студентинен турган команда колледждер жана жогорку окуу жайлар арасындагы шаардык кейс-чемпионатта биринчи орунду алды.',
        '48 саатта алар жергиликтүү компаниянын жаңы продуктусун илгерилетүү стратегиясын иштеп чыгып, аны калыстар тобунун алдында коргошту.',
        'Жеңүүчүлөрдү жана алардын насаатчысын куттуктайбыз!',
      ],
    },
  },
  {
    id: 'open-day-2027',
    date: '2026-12-14',
    category: 'admission',
    title: {
      ru: 'День открытых дверей для абитуриентов',
      en: 'Open day for applicants',
      ky: 'Абитуриенттер үчүн ачык эшиктер күнү',
    },
    excerpt: {
      ru: 'Приглашаем школьников и родителей познакомиться с направлением.',
      en: 'We invite school students and parents to get to know the program.',
      ky: 'Окуучуларды жана ата-энелерди багыт менен таанышууга чакырабыз.',
    },
    body: {
      ru: [
        'Приходите на День открытых дверей: расскажем о программе, преподавателях и условиях поступления.',
        'Вас ждут экскурсия по колледжу, мини-урок по маркетингу и встреча со студентами.',
        'Участие бесплатное, регистрация через форму на странице «Контакты».',
      ],
      en: [
        'Come to our Open Day: we will tell you about the program, the teachers and the admission requirements.',
        'A tour of the college, a mini marketing lesson and a meeting with students are waiting for you.',
        'Participation is free; register through the form on the Contacts page.',
      ],
      ky: [
        'Ачык эшиктер күнүнө келиңиз: программа, мугалимдер жана тапшыруу шарттары жөнүндө айтып беребиз.',
        'Сизди колледж боюнча экскурсия, маркетинг боюнча мини-сабак жана студенттер менен жолугушуу күтөт.',
        'Катышуу акысыз, «Байланыш» барагындагы форма аркылуу катталыңыз.',
      ],
    },
  },
  {
    id: 'practice-partners',
    date: '2026-09-12',
    category: 'events',
    title: {
      ru: 'Новые компании-партнёры для практики',
      en: 'New partner companies for internships',
      ky: 'Практика үчүн жаңы өнөктөш компаниялар',
    },
    excerpt: {
      ru: 'Ещё пять компаний готовы принять наших студентов на стажировку.',
      en: 'Five more companies are ready to host our students for internships.',
      ky: 'Дагы беш компания биздин студенттерди стажировкага кабыл алууга даяр.',
    },
    body: {
      ru: [
        'В этом учебном году к программе практики присоединились пять новых компаний: digital-агентство, сеть кофеен, интернет-магазин, IT-компания и медиа.',
        'Студенты 3 и 4 курсов смогут пройти практику и получить первый опыт работы в команде.',
      ],
      en: [
        'This academic year, five new companies joined the internship program: a digital agency, a coffee chain, an online store, an IT company and a media outlet.',
        'Third- and fourth-year students will be able to complete internships and gain their first experience of working in a team.',
      ],
      ky: [
        'Бул окуу жылында практика программасына беш жаңы компания кошулду: digital-агенттик, кофейнялар тармагы, интернет-дүкөн, IT-компания жана медиа.',
        '3 жана 4-курстун студенттери практикадан өтүп, командада иштөөнүн биринчи тажрыйбасын алышат.',
      ],
    },
  },
  {
    id: 'admission-2027',
    date: '2026-08-01',
    category: 'admission',
    title: {
      ru: 'Начался приём документов на 2027 год',
      en: 'Admissions for 2027 are now open',
      ky: '2027-жылга документтерди кабыл алуу башталды',
    },
    excerpt: {
      ru: 'Рассказываем, какие документы нужны и как подать заявку.',
      en: 'Here is which documents you need and how to apply.',
      ky: 'Кандай документтер керек жана арызды кантип берүү керектигин айтып беребиз.',
    },
    body: {
      ru: [
        'Приём документов на направление «Маркетинг» открыт. Поступить можно после 9 или 11 класса.',
        'Понадобятся: аттестат, паспорт или свидетельство о рождении, фото 3×4 и медицинская справка.',
        'Если остались вопросы, задайте их через форму на странице «Контакты».',
      ],
      en: [
        'Admissions to the Marketing program are open. You can apply after grade 9 or grade 11.',
        'You will need: a school certificate, a passport or birth certificate, a 3×4 photo and a medical certificate.',
        'If you have any questions, ask them through the form on the Contacts page.',
      ],
      ky: [
        '«Маркетинг» багытына документтерди кабыл алуу ачык. 9 же 11-класстан кийин тапшырса болот.',
        'Керектүү документтер: аттестат, паспорт же туулгандыгы тууралуу күбөлүк, 3×4 сүрөт жана медициналык маалымкат.',
        'Суроолоруңуз калса, аларды «Байланыш» барагындагы форма аркылуу бериңиз.',
      ],
    },
  },
  {
    id: 'tiktok-million',
    date: '2026-05-18',
    category: 'achievements',
    title: {
      ru: 'Студенческий TikTok набрал миллион просмотров',
      en: 'Student TikTok reaches a million views',
      ky: 'Студенттик TikTok миллион көрүүгө жетти',
    },
    excerpt: {
      ru: 'Учебный проект превратился в популярный аккаунт колледжа.',
      en: 'A study project turned into the college\'s popular account.',
      ky: 'Окуу долбоору колледждин популярдуу аккаунтуна айланды.',
    },
    body: {
      ru: [
        'Учебный проект по SMM вышел за рамки занятий: видео о студенческой жизни набрали более миллиона просмотров.',
        'Теперь студенты ведут аккаунт колледжа вместе с преподавателем и учатся работать с реальной аудиторией.',
      ],
      en: [
        'A study SMM project went beyond the classroom: videos about student life gained more than a million views.',
        'Now students run the college account together with a teacher and learn to work with a real audience.',
      ],
      ky: [
        'SMM боюнча окуу долбоору сабактын чегинен чыкты: студенттик жашоо тууралуу видеолор миллиондон ашык көрүү топтоду.',
        'Азыр студенттер колледждин аккаунтун мугалим менен бирге жүргүзүп, чыныгы аудитория менен иштөөнү үйрөнүшөт.',
      ],
    },
  },
]

export const faq = [
  // TODO: уточнить у колледжа — на college.edu.kg нет подготовительного года (написано только «Выпускники 9 или 11 класса»)
  {
    q: { ru: 'Кто может поступить на направление?', en: 'Who can apply to the program?', ky: 'Багытка ким тапшыра алат?' },
    a: {
      ru: 'Выпускники 9 и 11 классов. После 9 класса сначала идёт год общеобразовательных предметов. Специальной подготовки не нужно — всему научим с нуля.',
      en: 'Graduates of grades 9 and 11. After grade 9, you first take a year of general education subjects. No special preparation is needed: we will teach you everything from scratch.',
      ky: '9 жана 11-класстардын бүтүрүүчүлөрү. 9-класстан кийин адегенде бир жыл жалпы билим берүүчү предметтер окулат. Атайын даярдык керек эмес — баарын нөлдөн үйрөтөбүз.',
    },
  },
  // TODO: уточнить у колледжа — на college.edu.kg нет подготовительного года (написано только «Выпускники 9 или 11 класса»)
  {
    q: { ru: 'Сколько длится обучение?', en: 'How long does the program take?', ky: 'Окуу канча убакытка созулат?' },
    a: {
      ru: '2 года (4 семестра), очно в Бишкеке. Для поступающих после 9 класса — плюс 1 год.',
      en: '2 years (4 semesters), full-time in Bishkek. Applicants after grade 9 study 1 more year.',
      ky: '2 жыл (4 семестр), күндүзгү, Бишкекте. 9-класстан кийин тапшыргандар үчүн — дагы 1 жыл.',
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
  instagram: { name: 'engineering.college.la', url: 'https://www.instagram.com/engineering.college.la/' },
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
