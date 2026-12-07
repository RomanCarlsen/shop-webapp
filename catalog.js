const CATEGORIES = [
  {
    id: "smartphones",
    title: "Смартфони",
    img: "img/cat-smartphones.png",
    description: "Актуальні моделі смартфонів — від популярних базових версій до флагманів з високою частотою оновлення екрана, потужними процесорами, камерами та різними обсягами пам'яті."
  },
  {
    id: "laptops",
    title: "Ноутбуки",
    img: "img/cat-laptops.png",
    description: "Ноутбуки та ультрабуки для роботи, навчання, коду, монтажу та поїздок у різних конфігураціях оперативної пам'яті, SSD та діагоналей екрана."
  },
  {
    id: "pcs",
    title: "Ігрові комп'ютери",
    img: "img/cat-pcs.png",
    description: "Готові системні блоки та ігрові збірки для високого FPS, стримінгу та роботи з графікою під потрібну роздільну здатність і бюджет."
  },
  {
    id: "tv",
    title: "TV / Монітори",
    img: "img/cat-tv.png",
    description: "Телевізори для фільмів і консолей та монітори для роботи, навчання й ігор з високою герцовкою та точною передачею кольору."
  },
  {
    id: "scooters",
    title: "Самокати",
    img: "img/cat-scooters.png",
    description: "Міські та позашляхові електросамокати для щоденних поїздок з різною потужністю двигуна, запасом ходу, швидкістю та ємністю батареї."
  },
  {
    id: "stations",
    title: "Зарядні станції",
    img: "img/cat-stations.png",
    description: "Портативні зарядні станції для резервного живлення дому, квартири, офісу або виїздів на природу з підключенням роутера, ПК та побутової техніки."
  },
  {
    id: "batteries",
    title: "Додаткові батареї",
    img: "img/cat-batteries.png",
    description: "Додаткові акумуляторні модулі та зовнішні батареї для збільшення автономності зарядних станцій і пристроїв."
  },
  {
    id: "appliances",
    title: "Побутова техніка",
    img: "img/cat-appliances.png",
    description: "Практична техніка для дому та щоденного побуту — для кухні, прибирання й комфорту з акцентом на надійність та зручність."
  },
  {
    id: "gadgets",
    title: "Гаджети",
    img: "img/cat-gadgets.png",
    description: "Смарт-годинники, фітнес-браслети та розумні девайси на кожен день для контролю активності, пульсу, сну та сповіщень."
  },
  {
    id: "tablets",
    title: "Планшети",
    img: "img/cat-tablets.png",
    description: "Компактні та великоформатні планшети для навчання, читання, конспектів, відео та роботи в дорозі."
  },
  {
    id: "solar",
    title: "Сонячні панелі",
    img: "img/cat-solar.png",
    description: "Портативні та стаціонарні сонячні панелі для генерації енергії від сонця та заряджання станцій у поїздках або на дачі."
  },
  {
    id: "audio",
    title: "Audio",
    img: "img/cat-audio.png",
    description: "Навушники, TWS-гарнітури, колонки та аудіотехніка для музики, ігор і дзвінків з чистим звуком та зручною посадкою."
  },
  {
    id: "gaming",
    title: "Геймінг",
    img: "img/cat-gaming.png",
    description: "Геймпади, миші, клавіатури, гарнітури та ігрові девайси для ПК і консолей зі швидким відгуком та ергономікою."
  },
  {
    id: "accessories",
    title: "Аксесуари",
    img: "img/cat-accessories.png",
    description: "Кабелі, зарядні блоки, перехідники, чохли, захисне скло та павербанки з підтримкою USB-C, MagSafe та швидкої зарядки."
  }
];

const PRODUCTS = [
  // ================= iPhone 18 серія =================
  {
    id: "iphone-18-pro-max",
    category: "smartphones",
    series: "18",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 18 Pro Max",
    inStock: true,
    rating: "5.0",
    reviewsCount: 14,
    badgeDiscount: "-8%",
    badgeBenefit: "ВИГОДА 5 500₴",
    battery: "5200 мА·год",
    variants: [
      { storage: "256 GB", price: 62999, oldPrice: 68499 },
      { storage: "512 GB", price: 71999, oldPrice: 77499 },
      { storage: "1 TB",   price: 82999, oldPrice: 88999 },
      { storage: "2 TB",   price: 94999, oldPrice: 101999 }
    ],
    colors: [
      { name: "Deep Blue (Глибокий синій)", hex: "#1d3b66", img: "img/iphone-18-pro-max-blue.png" },
      { name: "Titanium Silver (Сріблястий)", hex: "#cbd5e1", img: "img/iphone-18-pro-max-silver.png" },
      { name: "Graphite Black (Графітовий)", hex: "#1e293b", img: "img/iphone-18-pro-max-black.png" },
      { name: "Desert Bronze (Бронзовий)", hex: "#b47b56", img: "img/iphone-18-pro-max-bronze.png" }
    ],
    description: "iPhone 18 Pro Max — топовий флагман Apple з 6,9-дюймовим LTPO OLED-дисплеєм 120 Гц, процесором Apple A20 Pro, 12 ГБ оперативної пам'яті та системою камер 48 МП з покращеним перископ-зумом.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,9\" Super Retina XDR OLED, 2868×1320, 120 Гц"],
      ["Процесор", "Apple A20 Pro (2 нм)"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Основна камера", "Потрійна 48 МП + 48 МП + 48 МП"],
      ["Фронтальна камера", "24 МП TrueDepth"],
      ["Акумулятор", "5200 мА·год, MagSafe / Qi2"],
      ["Операційна система", "iOS 27"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-18-pro",
    category: "smartphones",
    series: "18",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 18 Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 11,
    badgeDiscount: "-9%",
    badgeBenefit: "ВИГОДА 5 000₴",
    battery: "3950 мА·год",
    variants: [
      { storage: "256 GB", price: 54999, oldPrice: 59999 },
      { storage: "512 GB", price: 63499, oldPrice: 68499 },
      { storage: "1 TB",   price: 73999, oldPrice: 79499 }
    ],
    colors: [
      { name: "Deep Blue (Глибокий синій)", hex: "#1d3b66", img: "img/iphone-18-pro-blue.png" },
      { name: "Titanium Silver (Сріблястий)", hex: "#cbd5e1", img: "img/iphone-18-pro-silver.png" },
      { name: "Graphite Black (Графітовий)", hex: "#1e293b", img: "img/iphone-18-pro-black.png" }
    ],
    description: "iPhone 18 Pro поєднує компактний корпус 6,3 дюйма, титанову рамку, процесор Apple A20 Pro та професійну камеру 48 МП.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A20 Pro"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Основна камера", "Потрійна 48 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-18",
    category: "smartphones",
    series: "18",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 18",
    inStock: true,
    rating: "4.9",
    reviewsCount: 9,
    badgeDiscount: "-10%",
    badgeBenefit: "ВИГОДА 4 500₴",
    battery: "3850 мА·год",
    variants: [
      { storage: "128 GB", price: 41999, oldPrice: 46499 },
      { storage: "256 GB", price: 46999, oldPrice: 51499 },
      { storage: "512 GB", price: 54999, oldPrice: 59999 }
    ],
    colors: [
      { name: "Ultramarine Blue (Синій)", hex: "#2563eb", img: "img/iphone-18-blue.png" },
      { name: "Midnight Black (Чорний)", hex: "#1e293b", img: "img/iphone-18-black.png" },
      { name: "Starlight White (Білий)", hex: "#e2e8f0", img: "img/iphone-18-white.png" },
      { name: "Teal (Бірюзовий)", hex: "#0d9488", img: "img/iphone-18-teal.png" }
    ],
    description: "Базовий iPhone 18 нового покоління з плавним OLED-екраном 120 Гц, процесором Apple A20 та підтримкою Apple Intelligence.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A20"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 17 серія =================
  {
    id: "iphone-17-pro-max",
    category: "smartphones",
    series: "17",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 17 Pro Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 28,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 7 979₴",
    battery: "5088 мА·год",
    variants: [
      { storage: "256 GB", price: 53199, oldPrice: 61178 },
      { storage: "512 GB", price: 61499, oldPrice: 69478 },
      { storage: "1 TB",   price: 71999, oldPrice: 79999 },
      { storage: "2 TB",   price: 83999, oldPrice: 91999 }
    ],
    colors: [
      { name: "Deep Blue (Глибокий синій)", hex: "#233d5c", img: "img/iphone-17-pro-max-blue.png" },
      { name: "Silver (Сріблястий)", hex: "#d4d7dc", img: "img/iphone-17-pro-max-silver.png" },
      { name: "Cosmic Orange (Помаранчевий)", hex: "#d6723b", img: "img/iphone-17-pro-max-orange.png" }
    ],
    description: "iPhone 17 Pro Max — флагманський смартфон від Apple, оснащений 6,9-дюймовим дисплеєм Super Retina XDR OLED з роздільною здатністю 2868 × 1320 пікселів та частотою оновлення 120 Гц. Працює на процесорі Apple A19 Pro з 12 ГБ оперативної пам'яті.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,9\" Super Retina XDR OLED, 2868×1320, 120 Гц"],
      ["Процесор", "Apple A19 Pro"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Основна камера", "Потрійна 48 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-17-pro",
    category: "smartphones",
    series: "17",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 17 Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-11%",
    badgeBenefit: "ВИГОДА 5 800₴",
    battery: "3750 мА·год",
    variants: [
      { storage: "256 GB", price: 47499, oldPrice: 53299 },
      { storage: "512 GB", price: 55499, oldPrice: 61299 },
      { storage: "1 TB",   price: 64999, oldPrice: 70999 }
    ],
    colors: [
      { name: "Deep Blue (Глибокий синій)", hex: "#233d5c", img: "img/iphone-17-pro-blue.png" },
      { name: "Silver (Сріблястий)", hex: "#d4d7dc", img: "img/iphone-17-pro-silver.png" },
      { name: "Cosmic Orange (Помаранчевий)", hex: "#d6723b", img: "img/iphone-17-pro-orange.png" }
    ],
    description: "Компактний флагман iPhone 17 Pro з 6,3-дюймовим дисплеєм ProMotion 120 Гц, процесором Apple A19 Pro та 12 ГБ ОЗП.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A19 Pro"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-17-air",
    category: "smartphones",
    series: "17",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 17 Air",
    inStock: true,
    rating: "4.8",
    reviewsCount: 15,
    badgeDiscount: "-10%",
    badgeBenefit: "ВИГОДА 4 800₴",
    battery: "3500 мА·год",
    variants: [
      { storage: "256 GB", price: 42999, oldPrice: 47799 },
      { storage: "512 GB", price: 50499, oldPrice: 55299 }
    ],
    colors: [
      { name: "Sky Blue (Небесно-блакитний)", hex: "#38bdf8", img: "img/iphone-17-air-blue.png" },
      { name: "Space Black (Космічний чорний)", hex: "#1e293b", img: "img/iphone-17-air-black.png" },
      { name: "Cloud White (Білий)", hex: "#f1f5f9", img: "img/iphone-17-air-white.png" }
    ],
    description: "Ультратонкий iPhone 17 Air з 6,6-дюймовим OLED-екраном 120 Гц та процесором Apple A19.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,6\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A19"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-17",
    category: "smartphones",
    series: "17",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 17",
    inStock: true,
    rating: "4.9",
    reviewsCount: 22,
    badgeDiscount: "-12%",
    badgeBenefit: "ВИГОДА 4 900₴",
    battery: "3690 мА·год",
    variants: [
      { storage: "128 GB", price: 36499, oldPrice: 41399 },
      { storage: "256 GB", price: 41299, oldPrice: 46199 },
      { storage: "512 GB", price: 48999, oldPrice: 53999 }
    ],
    colors: [
      { name: "Mist Blue (Туманно-синій)", hex: "#3b82f6", img: "img/iphone-17-blue.png" },
      { name: "Black (Чорний)", hex: "#1e293b", img: "img/iphone-17-black.png" },
      { name: "Sage Green (Шавлієвий)", hex: "#4d7c6f", img: "img/iphone-17-green.png" },
      { name: "Lavender (Лавандовий)", hex: "#a78bfa", img: "img/iphone-17-lavender.png" }
    ],
    description: "iPhone 17 з 6,3-дюймовим дисплеєм ProMotion 120 Гц, процесором Apple A19 та покращеною фронтальною камерою 18 МП.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A19"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 16 серія =================
  {
    id: "iphone-16-pro-max",
    category: "smartphones",
    series: "16",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 16 Pro Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 47,
    badgeDiscount: "-14%",
    badgeBenefit: "ВИГОДА 7 200₴",
    battery: "4685 мА·год",
    variants: [
      { storage: "256 GB", price: 45999, oldPrice: 53199 },
      { storage: "512 GB", price: 53999, oldPrice: 61199 },
      { storage: "1 TB",   price: 62999, oldPrice: 70499 }
    ],
    colors: [
      { name: "Desert Titanium (Пустельний титан)", hex: "#c2a385", img: "img/iphone-16-pro-max-desert.png" },
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: "img/iphone-16-pro-max-natural.png" },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: "img/iphone-16-pro-max-black.png" },
      { name: "White Titanium (Білий титан)", hex: "#e5e7eb", img: "img/iphone-16-pro-max-white.png" }
    ],
    description: "iPhone 16 Pro Max з титановим корпусом Grade 5, 6,9-дюймовим екраном 120 Гц та процесором Apple A18 Pro.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,9\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A18 Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-16-pro",
    category: "smartphones",
    series: "16",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 16 Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 39,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 900₴",
    battery: "3582 мА·год",
    variants: [
      { storage: "128 GB", price: 38999, oldPrice: 44899 },
      { storage: "256 GB", price: 42999, oldPrice: 48899 },
      { storage: "512 GB", price: 50499, oldPrice: 56499 },
      { storage: "1 TB",   price: 58999, oldPrice: 64999 }
    ],
    colors: [
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: "img/iphone-16-pro-natural.png" },
      { name: "Desert Titanium (Пустельний титан)", hex: "#c2a385", img: "img/iphone-16-pro-desert.png" },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: "img/iphone-16-pro-black.png" },
      { name: "White Titanium (Білий титан)", hex: "#e5e7eb", img: "img/iphone-16-pro-white.png" }
    ],
    description: "iPhone 16 Pro з 6,3-дюймовим екраном 120 Гц, процесором A18 Pro та 5x оптичним зумом.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A18 Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-16",
    category: "smartphones",
    series: "16",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 16",
    inStock: true,
    rating: "4.8",
    reviewsCount: 51,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 5 300₴",
    battery: "3561 мА·год",
    variants: [
      { storage: "128 GB", price: 30999, oldPrice: 36299 },
      { storage: "256 GB", price: 35499, oldPrice: 40799 },
      { storage: "512 GB", price: 42999, oldPrice: 48499 }
    ],
    colors: [
      { name: "Ultramarine (Ультрамарин)", hex: "#3b5bdb", img: "img/iphone-16-ultramarine.png" },
      { name: "Black (Чорний)", hex: "#1e293b", img: "img/iphone-16-black.png" },
      { name: "Teal (Бірюзовий)", hex: "#0ca678", img: "img/iphone-16-teal.png" },
      { name: "Pink (Рожевий)", hex: "#f06595", img: "img/iphone-16-pink.png" },
      { name: "White (Білий)", hex: "#e9ecef", img: "img/iphone-16-white.png" }
    ],
    description: "iPhone 16 з чипом Apple A18, Action Button та Camera Control.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,1\" Super Retina XDR OLED"],
      ["Процесор", "Apple A18"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 15 серія =================
  {
    id: "iphone-15-pro-max",
    category: "smartphones",
    series: "15",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 15 Pro Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 64,
    badgeDiscount: "-16%",
    badgeBenefit: "ВИГОДА 7 400₴",
    battery: "4441 мА·год",
    variants: [
      { storage: "256 GB", price: 39499, oldPrice: 46899 },
      { storage: "512 GB", price: 46499, oldPrice: 53899 },
      { storage: "1 TB",   price: 53999, oldPrice: 61499 }
    ],
    colors: [
      { name: "Blue Titanium (Синій титан)", hex: "#2f4159", img: "img/iphone-15-pro-max-blue.png" },
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: "img/iphone-15-pro-max-natural.png" },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: "img/iphone-15-pro-max-black.png" },
      { name: "White Titanium (Білий титан)", hex: "#e5e7eb", img: "img/iphone-15-pro-max-white.png" }
    ],
    description: "iPhone 15 Pro Max у титановому корпусі з процесором A17 Pro та роз'ємом USB-C.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,7\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A17 Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-15-pro",
    category: "smartphones",
    series: "15",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 15 Pro",
    inStock: true,
    rating: "4.8",
    reviewsCount: 53,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 5 800₴",
    battery: "3274 мА·год",
    variants: [
      { storage: "128 GB", price: 32999, oldPrice: 38799 },
      { storage: "256 GB", price: 36999, oldPrice: 42799 },
      { storage: "512 GB", price: 43499, oldPrice: 49499 }
    ],
    colors: [
      { name: "Blue Titanium (Синій титан)", hex: "#2f4159", img: "img/iphone-15-pro-blue.png" },
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: "img/iphone-15-pro-natural.png" },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: "img/iphone-15-pro-black.png" }
    ],
    description: "Легкий титановий iPhone 15 Pro з екраном 6,1\" 120 Гц та чипом A17 Pro.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,1\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A17 Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-15",
    category: "smartphones",
    series: "15",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 15",
    inStock: true,
    rating: "4.8",
    reviewsCount: 72,
    badgeDiscount: "-17%",
    badgeBenefit: "ВИГОДА 5 200₴",
    battery: "3349 мА·год",
    variants: [
      { storage: "128 GB", price: 25999, oldPrice: 31199 },
      { storage: "256 GB", price: 29999, oldPrice: 35199 },
      { storage: "512 GB", price: 36499, oldPrice: 41999 }
    ],
    colors: [
      { name: "Blue (Блакитний)", hex: "#93c5fd", img: "img/iphone-15-blue.png" },
      { name: "Black (Чорний)", hex: "#1e293b", img: "img/iphone-15-black.png" },
      { name: "Pink (Рожевий)", hex: "#f9a8d4", img: "img/iphone-15-pink.png" },
      { name: "Green (Зелений)", hex: "#86efac", img: "img/iphone-15-green.png" }
    ],
    description: "iPhone 15 з Dynamic Island, камерою 48 МП, процесором A16 Bionic та портом USB-C.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,1\" Super Retina XDR OLED"],
      ["Процесор", "Apple A16 Bionic"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 14 серія =================
  {
    id: "iphone-14-pro-max",
    category: "smartphones",
    series: "14",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 14 Pro Max",
    inStock: true,
    rating: "4.8",
    reviewsCount: 81,
    badgeDiscount: "-18%",
    badgeBenefit: "ВИГОДА 6 800₴",
    battery: "4323 мА·год",
    variants: [
      { storage: "128 GB", price: 30999, oldPrice: 37799 },
      { storage: "256 GB", price: 34499, oldPrice: 41299 },
      { storage: "512 GB", price: 40499, oldPrice: 47499 }
    ],
    colors: [
      { name: "Deep Purple (Темно-фіолетовий)", hex: "#4c3b5c", img: "img/iphone-14-pro-max-purple.png" },
      { name: "Space Black (Космічний чорний)", hex: "#1f2937", img: "img/iphone-14-pro-max-black.png" },
      { name: "Silver (Сріблястий)", hex: "#e5e7eb", img: "img/iphone-14-pro-max-silver.png" },
      { name: "Gold (Золотий)", hex: "#e6cfa3", img: "img/iphone-14-pro-max-gold.png" }
    ],
    description: "iPhone 14 Pro Max з 6,7-дюймовим екраном 120 Гц, Dynamic Island та камерою 48 МП.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,7\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A16 Bionic"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-14",
    category: "smartphones",
    series: "14",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 14",
    inStock: true,
    rating: "4.7",
    reviewsCount: 94,
    badgeDiscount: "-19%",
    badgeBenefit: "ВИГОДА 4 900₴",
    battery: "3279 мА·год",
    variants: [
      { storage: "128 GB", price: 20999, oldPrice: 25899 },
      { storage: "256 GB", price: 24499, oldPrice: 29399 },
      { storage: "512 GB", price: 29999, oldPrice: 34999 }
    ],
    colors: [
      { name: "Blue (Синій)", hex: "#60a5fa", img: "img/iphone-14-blue.png" },
      { name: "Midnight (Темна ніч)", hex: "#1e293b", img: "img/iphone-14-midnight.png" },
      { name: "Starlight (Сяюча зірка)", hex: "#f1f5f9", img: "img/iphone-14-starlight.png" },
      { name: "Purple (Фіолетовий)", hex: "#c084fc", img: "img/iphone-14-purple.png" }
    ],
    description: "Надійний iPhone 14 з 6,1-дюймовим OLED-дисплеєм та процесором A15 Bionic.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,1\" Super Retina XDR OLED"],
      ["Процесор", "Apple A15 Bionic"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 13 серія =================
  {
    id: "iphone-13-pro-max",
    category: "smartphones",
    series: "13",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 13 Pro Max",
    inStock: true,
    rating: "4.8",
    reviewsCount: 112,
    badgeDiscount: "-20%",
    badgeBenefit: "ВИГОДА 6 200₴",
    battery: "4352 мА·год",
    variants: [
      { storage: "128 GB", price: 24999, oldPrice: 31199 },
      { storage: "256 GB", price: 27999, oldPrice: 34199 },
      { storage: "512 GB", price: 32999, oldPrice: 39499 }
    ],
    colors: [
      { name: "Sierra Blue (Небесно-блакитний)", hex: "#7aa2c4", img: "img/iphone-13-pro-max-blue.png" },
      { name: "Graphite (Графітовий)", hex: "#374151", img: "img/iphone-13-pro-max-graphite.png" },
      { name: "Alpine Green (Альпійський зелений)", hex: "#3f5e4b", img: "img/iphone-13-pro-max-green.png" },
      { name: "Silver (Сріблястий)", hex: "#e5e7eb", img: "img/iphone-13-pro-max-silver.png" }
    ],
    description: "iPhone 13 Pro Max з екраном ProMotion 120 Гц та високою автономністю.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,7\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A15 Bionic"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-13",
    category: "smartphones",
    series: "13",
    brand: "Apple",
    title: "Мобільний телефон Apple iPhone 13",
    inStock: true,
    rating: "4.8",
    reviewsCount: 145,
    badgeDiscount: "-21%",
    badgeBenefit: "ВИГОДА 4 600₴",
    battery: "3240 мА·год",
    variants: [
      { storage: "128 GB", price: 17499, oldPrice: 22099 },
      { storage: "256 GB", price: 20499, oldPrice: 25099 },
      { storage: "512 GB", price: 24999, oldPrice: 29999 }
    ],
    colors: [
      { name: "Blue (Синій)", hex: "#2563eb", img: "img/iphone-13-blue.png" },
      { name: "Midnight (Темна ніч)", hex: "#1e293b", img: "img/iphone-13-midnight.png" },
      { name: "Starlight (Сяюча зірка)", hex: "#f1f5f9", img: "img/iphone-13-starlight.png" },
      { name: "Green (Зелений)", hex: "#2f523a", img: "img/iphone-13-green.png" }
    ],
    description: "Популярний базовий iPhone 13 з 6,1-дюймовим OLED-екраном та чипом Apple A15 Bionic.",
    specsFull: [
      ["Категорія", "Смартфони"],
      ["Дисплей", "6,1\" Super Retina XDR OLED"],
      ["Процесор", "Apple A15 Bionic"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  }
];