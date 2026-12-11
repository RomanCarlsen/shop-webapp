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

// ================= Самокати =================
  {
    id: "elektrosamokat-segway-ninebot-gt3-e",
    category: "scooters",
    brand: "Segway-Ninebot",
    title: "Електросамокат Segway-Ninebot GT3 E",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 8 250₴",
    variants: [
      { storage: "GT3 E / Electric Scooter", price: 55000, oldPrice: 63250 }
    ],
    colors: [
      { name: "Black / Red (Чорно-червоний)", hex: "#1e293b", img: "img/elektrosamokat-segway-ninebot-gt3-e.webp" }
    ],
    description: "Потужний електросамокат Segway-Ninebot GT3 E з впевненою динамікою, продуманою амортизацією та міцною конструкцією для активної міської їзди і поїздок на далекі дистанції.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Segway-Ninebot"],
      ["Модель", "GT3 E"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-kugoo-kirin-g4-max-dual",
    category: "scooters",
    brand: "Kugoo",
    title: "Електросамокат Kugoo Kirin G4 MAX Dual",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-10%",
    badgeBenefit: "ВИГОДА 5 500₴",
    variants: [
      { storage: "G4 MAX Dual / Dual Motor", price: 49500, oldPrice: 55000 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/elektrosamokat-kugoo-kirin-g4-max-dual.webp" }
    ],
    description: "Двомоторний електросамокат Kugoo Kirin G4 MAX Dual з високою тягою, витривалою підвіскою та стабільною поведінкою на різних типах покриття.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Kugoo"],
      ["Модель", "Kirin G4 MAX Dual"],
      ["Привід", "Повний (Dual Motor)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-kugoo-lx-11-plus",
    category: "scooters",
    brand: "Kugoo",
    title: "Електросамокат Kugoo LX 11 Plus",
    inStock: true,
    rating: "4.9",
    reviewsCount: 24,
    badgeDiscount: "-5%",
    badgeBenefit: "ВИГОДА 2 200₴",
    variants: [
      { storage: "LX 11 Plus / Off-Road Scooter", price: 44900, oldPrice: 47100 }
    ],
    colors: [
      { name: "Black / Yellow (Чорно-жовтий)", hex: "#eab308", img: "img/elektrosamokat-kugoo-lx-11-plus.webp" }
    ],
    description: "Потужний позашляховий електросамокат Kugoo LX 11 Plus з широкою платформою, масивною підвіскою та впевненим запасом ходу для складних маршрутів.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Kugoo"],
      ["Модель", "LX 11 Plus"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-xiaomi-electric-scooter-6-ultra-gl",
    category: "scooters",
    brand: "Xiaomi",
    title: "Електросамокат Xiaomi Electric Scooter 6 Ultra GL",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 445₴",
    variants: [
      { storage: "6 Ultra GL / Global", price: 36300, oldPrice: 41745 }
    ],
    colors: [
      { name: "Yellow / Black (Жовто-чорний)", hex: "#facc15", img: "img/elektrosamokat-xiaomi-electric-scooter-6-ultra-gl.webp" }
    ],
    description: "Сучасний електросамокат Xiaomi Electric Scooter 6 Ultra GL з яскравим дизайном, плавним ходом і зручним керуванням для щоденних поїздок містом.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Xiaomi"],
      ["Модель", "Electric Scooter 6 Ultra GL"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-xiaomi-electric-scooter-6-max-gl",
    category: "scooters",
    brand: "Xiaomi",
    title: "Електросамокат Xiaomi Electric Scooter 6 Max GL",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 846₴",
    variants: [
      { storage: "6 Max GL / Global", price: 32310, oldPrice: 37156 }
    ],
    colors: [
      { name: "Gray / Black (Сіро-чорний)", hex: "#4b5563", img: "img/elektrosamokat-xiaomi-electric-scooter-6-max-gl.webp" }
    ],
    description: "Практичний електросамокат Xiaomi Electric Scooter 6 Max GL з подовженою платформою, комфортною посадкою та стабільною автономністю на щодень.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Xiaomi"],
      ["Модель", "Electric Scooter 6 Max GL"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-segway-ninebot-max-g3-e",
    category: "scooters",
    brand: "Segway-Ninebot",
    title: "Електросамокат Segway-Ninebot MAX G3 E",
    inStock: true,
    rating: "4.9",
    reviewsCount: 27,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 470₴",
    variants: [
      { storage: "MAX G3 E / Electric Scooter", price: 29800, oldPrice: 34270 }
    ],
    colors: [
      { name: "Dark Gray / Black (Темно-сірий)", hex: "#334155", img: "img/elektrosamokat-segway-ninebot-max-g3-e.webp" }
    ],
    description: "Продовження популярної лінійки MAX — електросамокат Segway-Ninebot MAX G3 E з посиленою конструкцією, м'яким ходом та надійною електронікою для щоденного пересування.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Segway-Ninebot"],
      ["Модель", "MAX G3 E"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-kugoo-kirin-g3-pro-dual-2026",
    category: "scooters",
    brand: "Kugoo",
    title: "Електросамокат Kugoo Kirin G3 PRO Dual 2026",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-10%",
    badgeBenefit: "ВИГОДА 3 277₴",
    variants: [
      { storage: "G3 PRO Dual 2026 / Dual Motor", price: 29500, oldPrice: 32777 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/elektrosamokat-kugoo-kirin-g3-pro-dual-2026.webp" }
    ],
    description: "Оновлений двомоторний електросамокат Kugoo Kirin G3 PRO Dual 2026 з агресивним дизайном, хорошою динамікою та амортизацією для впевненої їзди.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Kugoo"],
      ["Модель", "Kirin G3 PRO Dual 2026"],
      ["Привід", "Повний (Dual Motor)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-kugoo-kirin-g4-2026",
    category: "scooters",
    brand: "Kugoo",
    title: "Електросамокат Kugoo Kirin G4 2026 (2000 Вт)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 12,
    badgeDiscount: "-33%",
    badgeBenefit: "ВИГОДА 13 100₴",
    variants: [
      { storage: "2026 / 2000 Вт", price: 28900, oldPrice: 42000 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#374151", img: "img/elektrosamokat-kugoo-kirin-g4-2026.webp" }
    ],
    description: "Електросамокат Kugoo Kirin G4 2026 з потужним мотором 2000 Вт (вітринний варіант) — забезпечує швидкий розгін, високу максимальну швидкість і впевнене подолання підйомів.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Kugoo"],
      ["Модель", "Kirin G4 2026"],
      ["Потужність", "2000 Вт"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-segway-ninebot-zt3-pro-e",
    category: "scooters",
    brand: "Segway-Ninebot",
    title: "Електросамокат Segway-Ninebot ZT3 PRO E",
    inStock: true,
    rating: "4.9",
    reviewsCount: 17,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 125₴",
    variants: [
      { storage: "ZT3 PRO E / Electric Scooter", price: 27500, oldPrice: 31625 }
    ],
    colors: [
      { name: "Black / Red (Чорно-червоний)", hex: "#dc2626", img: "img/elektrosamokat-segway-ninebot-zt3-pro-e.webp" }
    ],
    description: "Електросамокат Segway-Ninebot ZT3 PRO E з ефектною червоно-чорною стилістикою, витривалою ходовою частиною та комфортною керованістю.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Segway-Ninebot"],
      ["Модель", "ZT3 PRO E"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-kugoo-f3-pro-max",
    category: "scooters",
    brand: "Kugoo",
    title: "Електросамокат Kugoo F3 Pro Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-3%",
    badgeBenefit: "ВИГОДА 800₴",
    variants: [
      { storage: "F3 Pro Max / Electric Scooter", price: 27000, oldPrice: 27800 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#f97316", img: "img/elektrosamokat-kugoo-f3-pro-max.webp" }
    ],
    description: "Посилена версія Kugoo F3 Pro Max для щоденних поїздок з комфортною амортизацією, зручним кермом та збалансованою швидкістю.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Kugoo"],
      ["Модель", "F3 Pro Max"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-kugoo-f3-pro",
    category: "scooters",
    brand: "Kugoo",
    title: "Електросамокат Kugoo F3 Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 25,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 645₴",
    variants: [
      { storage: "F3 Pro / Electric Scooter", price: 24300, oldPrice: 27945 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#f97316", img: "img/elektrosamokat-kugoo-f3-pro.webp" }
    ],
    description: "Легший та маневреніший електросамокат Kugoo F3 Pro для міста — чудово підходить для щоденних поїздок на роботу, навчання та прогулянок.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Kugoo"],
      ["Модель", "F3 Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "elektrosamokat-kugoo-kirin-g2-master",
    category: "scooters",
    brand: "Kugoo",
    title: "Електросамокат Kugoo Kirin G2 Master",
    inStock: true,
    rating: "4.9",
    reviewsCount: 31,
    badgeDiscount: "-10%",
    badgeBenefit: "ВИГОДА 2 633₴",
    variants: [
      { storage: "G2 Master / Dual Motor", price: 23700, oldPrice: 26333 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/elektrosamokat-kugoo-kirin-g2-master.webp" }
    ],
    description: "Популярний електросамокат Kugoo Kirin G2 Master з двома моторами, м'якою підвіскою та високою прохідністю за доступну ціну.",
    specsFull: [
      ["Категорія", "Самокати"],
      ["Бренд", "Kugoo"],
      ["Модель", "Kirin G2 Master"],
      ["Привід", "Повний (Dual Motor)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= Зарядні станції =================
  {
    id: "ecoflow-delta-pro-ultra",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow DELTA Pro Ultra",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-9%",
    badgeBenefit: "ВИГОДА 7 200₴",
    variants: [
      { storage: "6144 Wh / 7200 W", price: 74200, oldPrice: 81400 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#1e293b", img: "img/ecoflow-delta-pro-ultra.webp" }
    ],
    description: "Модульна зарядна станція EcoFlow DELTA Pro Ultra для повного резервного живлення будинку або офісу з високою вихідною потужністю 7200 Вт та ємністю від 6 кВт·год.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "DELTA Pro Ultra"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-pro-3600wh",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow DELTA Pro 3600 Wh / 3600 W",
    inStock: true,
    rating: "4.9",
    reviewsCount: 24,
    variants: [
      { storage: "3600 Wh / 3600 W", price: 45900 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#1f2937", img: "img/ecoflow-delta-pro-3600wh.webp" }
    ],
    description: "Потужна портативна зарядна станція EcoFlow DELTA Pro на 3600 Вт·год з вихідною потужністю 3600 Вт, колесами та висувною ручкою для резервного живлення квартири чи будинку.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Ємність / Потужність", "3600 Wh / 3600 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-3-pro",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow DELTA 3 Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-14%",
    badgeBenefit: "ВИГОДА 7 100₴",
    variants: [
      { storage: "4096 Wh / 4000 W", price: 44900, oldPrice: 52000 }
    ],
    colors: [
      { name: "Silver / Black (Сріблясто-чорний)", hex: "#4b5563", img: "img/ecoflow-delta-3-pro.webp" }
    ],
    description: "Оновлена флагманська зарядна станція EcoFlow DELTA 3 Pro з швидкою зарядкою, тихою роботою та високою потужністю для побутової техніки й робочого місця.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "DELTA 3 Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-ep500pro",
    category: "stations",
    brand: "BLUETTI",
    title: "Портативна зарядна станція Bluetti EP500PRO",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-5%",
    badgeBenefit: "ВИГОДА 2 000₴",
    variants: [
      { storage: "5100 Wh / 3000 W", price: 41500, oldPrice: 43500 }
    ],
    colors: [
      { name: "White / Black (Біло-чорний)", hex: "#e5e7eb", img: "img/bluetti-ep500pro.webp" }
    ],
    description: "Мобільна зарядна станція на колесах Bluetti EP500PRO з акумулятором LiFePO4 на 5100 Вт·год та номінальною потужністю 3000 Вт для тривалої автономності.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "EP500PRO"],
      ["Тип акумулятора", "LiFePO4"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-elite-320",
    category: "stations",
    brand: "BLUETTI",
    title: "Портативна зарядна станція BLUETTI Elite 320",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-8%",
    badgeBenefit: "ВИГОДА 2 500₴",
    variants: [
      { storage: "3200 Wh / 2600 W", price: 27100, oldPrice: 29600 }
    ],
    colors: [
      { name: "Dark Gray (Темно-сірий)", hex: "#27272a", img: "img/bluetti-elite-320.webp" }
    ],
    description: "Надійна зарядна станція BLUETTI Elite 320 з довговічною батареєю LiFePO4, швидким заряджанням від мережі та великим набором виходів для дому і виїздів.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "Elite 320"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "jackery-explorer-2000-v2",
    category: "stations",
    brand: "Jackery",
    title: "Портативна зарядна станція Jackery Explorer 2000 v2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 17,
    badgeDiscount: "-9%",
    badgeBenefit: "ВИГОДА 2 800₴",
    variants: [
      { storage: "2042 Wh / 2200 W", price: 26900, oldPrice: 29700 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/jackery-explorer-2000-v2.webp" }
    ],
    description: "Потужна та зручна у транспортуванні зарядна станція Jackery Explorer 2000 v2 на колесах з висувною ручкою, акумулятором LiFePO4 та потужністю 2200 Вт.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Jackery"],
      ["Модель", "Explorer 2000 v2"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-river-3-max-plus-wireless",
    category: "stations",
    brand: "EcoFlow",
    title: "Зарядна станція EcoFlow RIVER 3 Max Plus Wireless",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-9%",
    badgeBenefit: "ВИГОДА 2 301₴",
    variants: [
      { storage: "858 Wh / 600 W", price: 25499, oldPrice: 27800 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/ecoflow-river-3-max-plus-wireless.webp" }
    ],
    description: "Компактна модульна станція EcoFlow RIVER 3 Max Plus Wireless зі знімним павербанком бездротової зарядки, підтримкою ДБЖ (UPS) і тихою роботою.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "RIVER 3 Max Plus Wireless"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-3-max",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow DELTA 3 Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    variants: [
      { storage: "2048 Wh / 2400 W", price: 24600 }
    ],
    colors: [
      { name: "Dark Gray (Темно-сірий)", hex: "#374151", img: "img/ecoflow-delta-3-max.webp" }
    ],
    description: "Універсальна зарядна станція EcoFlow DELTA 3 Max із швидкою зарядкою X-Stream, високою потужністю 2400 Вт та надійними елементами LiFePO4.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "DELTA 3 Max"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "anker-767-powerhouse",
    category: "stations",
    brand: "Anker",
    title: "Портативна зарядна станція Anker 767",
    inStock: true,
    rating: "4.9",
    reviewsCount: 22,
    badgeDiscount: "-6%",
    badgeBenefit: "ВИГОДА 1 500₴",
    variants: [
      { storage: "2048 Wh / 2400 W", price: 23600, oldPrice: 25100 }
    ],
    colors: [
      { name: "Dark Gray / Blue (Темно-сірий)", hex: "#1e293b", img: "img/anker-767-powerhouse.webp" }
    ],
    description: "Витривала зарядна станція Anker 767 (SOLIX F2000) у міцному корпусі на колесах з технологією GaNPrime, батареєю LiFePO4 та потужністю 2400 Вт.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Anker"],
      ["Модель", "767 (SOLIX F2000)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-stream-pro",
    category: "stations",
    brand: "EcoFlow",
    title: "Станція EcoFlow DELTA Stream Pro (1.92 кВт·год)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 13,
    badgeDiscount: "-22%",
    badgeBenefit: "ВИГОДА 6 500₴",
    variants: [
      { storage: "1920 Wh / 1800 W", price: 23000, oldPrice: 29500 }
    ],
    colors: [
      { name: "Black / Silver (Чорно-сріблястий)", hex: "#27272a", img: "img/ecoflow-delta-stream-pro.webp" }
    ],
    description: "Компактна вертикальна зарядна станція EcoFlow DELTA Stream Pro ємністю 1.92 кВт·год для зручного розміщення вдома та стабільного резервного живлення.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Ємність", "1.92 кВт·год (1920 Вт·год)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-2-max",
    category: "stations",
    brand: "EcoFlow",
    title: "Delta 2 Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 29,
    badgeDiscount: "-66%",
    badgeBenefit: "ВИГОДА 44 600₴",
    variants: [
      { storage: "2048 Wh / 2400 W", price: 22900, oldPrice: 67500 }
    ],
    colors: [
      { name: "Black / Silver (Чорно-сріблястий)", hex: "#334155", img: "img/ecoflow-delta-2-max.webp" }
    ],
    description: "Популярна зарядна станція EcoFlow DELTA 2 Max на 2048 Вт·год з акумулятором LFP на 3000+ циклів, вихідною потужністю 2400 Вт та можливістю розширення ємності.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "DELTA 2 Max"],
      ["Ємність / Потужність", "2048 Wh / 2400 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "jackery-explorer-1000-v2",
    category: "stations",
    brand: "Jackery",
    title: "Портативна зарядна станція Jackery Explorer 1000 v2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 20,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 3 500₴",
    variants: [
      { storage: "1070 Wh / 1500 W", price: 19900, oldPrice: 23400 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/jackery-explorer-1000-v2.webp" }
    ],
    description: "Оновлена портативна зарядна станція Jackery Explorer 1000 v2 з акумулятором LiFePO4 на 1070 Вт·год, потужністю 1500 Вт та швидкою зарядкою за 1 годину.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Jackery"],
      ["Модель", "Explorer 1000 v2"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-elite-200-v2",
    category: "stations",
    brand: "BLUETTI",
    title: "Зарядна станція Bluetti Elite 200 V2, 2600 Вт, 2073.6 Вт·год",
    inStock: true,
    rating: "4.9",
    reviewsCount: 25,
    badgeDiscount: "-33%",
    badgeBenefit: "ВИГОДА 9 500₴",
    variants: [
      { storage: "2073.6 Wh / 2600 W", price: 19500, oldPrice: 29000 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#1f2937", img: "img/bluetti-elite-200-v2.webp" }
    ],
    description: "Компактна й високопотужна зарядна станція Bluetti Elite 200 V2 з номінальною потужністю 2600 Вт, ємністю 2073.6 Вт·год та ресурсом батареї до 6000 циклів.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "Elite 200 V2"],
      ["Ємність / Потужність", "2073.6 Вт·год / 2600 Вт"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-ac180p",
    category: "stations",
    brand: "BLUETTI",
    title: "Портативна зарядна електростанція Bluetti AC180P",
    inStock: true,
    rating: "4.9",
    reviewsCount: 23,
    badgeDiscount: "-16%",
    badgeBenefit: "ВИГОДА 3 600₴",
    variants: [
      { storage: "1440 Wh / 1800 W", price: 19400, oldPrice: 23000 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/bluetti-ac180p.webp" }
    ],
    description: "Портативна зарядна електростанція Bluetti AC180P з вихідною потужністю 1800 Вт, швидкою зарядкою Turbo Charging та функцією ДБЖ для дому й поїздок.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "AC180P"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-3-plus",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow DELTA 3 Plus",
    inStock: true,
    rating: "4.9",
    reviewsCount: 28,
    badgeDiscount: "-17%",
    badgeBenefit: "ВИГОДА 3 900₴",
    variants: [
      { storage: "1024 Wh / 1800 W", price: 19100, oldPrice: 23000 }
    ],
    colors: [
      { name: "Silver / Black (Сріблясто-чорний)", hex: "#64748b", img: "img/ecoflow-delta-3-plus.webp" }
    ],
    description: "Швидка і тиха зарядна станція EcoFlow DELTA 3 Plus на 1024 Вт·год з піковою потужністю X-Boost, підтримкою двох сонячних входів та перемиканням UPS менше 10 мс.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "DELTA 3 Plus"],
      ["Ємність / Потужність", "1024 Wh / 1800 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-premium-200-v2",
    category: "stations",
    brand: "BLUETTI",
    title: "Зарядна станція BLUETTI Premium 200 V2 2700W",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    variants: [
      { storage: "2073.6 Wh / 2700 W", price: 18100 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/bluetti-premium-200-v2.webp" }
    ],
    description: "Зарядна станція BLUETTI Premium 200 V2 з підвищеною вихідною потужністю 2700 Вт та акумулятором LiFePO4 для впевненої роботи потужних приладів.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "Premium 200 V2"],
      ["Потужність", "2700 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-3",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow DELTA 3",
    inStock: true,
    rating: "4.9",
    reviewsCount: 31,
    badgeDiscount: "-16%",
    badgeBenefit: "ВИГОДА 3 300₴",
    variants: [
      { storage: "1024 Wh / 1800 W", price: 17700, oldPrice: 21000 }
    ],
    colors: [
      { name: "Dark Gray (Темно-сірий)", hex: "#374151", img: "img/ecoflow-delta-3.webp" }
    ],
    description: "Нове покоління бестселера EcoFlow DELTA 3: 1024 Вт·год ємності, 1800 Вт потужності, заряджання до 100% за 56 хвилин та мінімальний рівень шуму до 30 дБ.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "DELTA 3"],
      ["Ємність / Потужність", "1024 Wh / 1800 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-delta-2",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow DELTA 2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 45,
    variants: [
      { storage: "1024 Wh / 1800 W", price: 17400 }
    ],
    colors: [
      { name: "Black / Silver (Чорно-сріблястий)", hex: "#1f2937", img: "img/ecoflow-delta-2.webp" }
    ],
    description: "Перевірена зарядна станція EcoFlow DELTA 2 на 1024 Вт·год з LiFePO4 акумулятором, вихідною потужністю 1800 Вт і можливістю підключення додаткової батареї.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "DELTA 2"],
      ["Ємність / Потужність", "1024 Wh / 1800 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "jackery-explorer-1000-plus",
    category: "stations",
    brand: "Jackery",
    title: "Портативна зарядна станція Jackery Explorer 1000 Plus",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-2%",
    badgeBenefit: "ВИГОДА 350₴",
    variants: [
      { storage: "1264 Wh / 2000 W", price: 14650, oldPrice: 15000 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/jackery-explorer-1000-plus.webp" }
    ],
    description: "Зарядна станція Jackery Explorer 1000 Plus з ємністю 1264 Вт·год, потужністю 2000 Вт та можливістю розширення додатковими батарейними блоками.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Jackery"],
      ["Модель", "Explorer 1000 Plus"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "jackery-explorer-1000-pro",
    category: "stations",
    brand: "Jackery",
    title: "Портативна зарядна станція Jackery Explorer 1000 Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 24,
    badgeDiscount: "-9%",
    badgeBenefit: "ВИГОДА 1 290₴",
    variants: [
      { storage: "1002 Wh / 1000 W", price: 12440, oldPrice: 13730 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/jackery-explorer-1000-pro.webp" }
    ],
    description: "Зручна зарядна станція Jackery Explorer 1000 Pro зі складною ручкою, швидкою зарядкою за 1.8 години та чистим синусоїдальним сигналом 1000 Вт.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Jackery"],
      ["Модель", "Explorer 1000 Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-premium-100-v2",
    category: "stations",
    brand: "BLUETTI",
    title: "Портативна зарядна станція BLUETTI Premium 100 V2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-12%",
    badgeBenefit: "ВИГОДА 1 700₴",
    variants: [
      { storage: "1024 Wh / 1800 W", price: 12300, oldPrice: 14000 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/bluetti-premium-100-v2.webp" }
    ],
    description: "Компактна зарядна станція BLUETTI Premium 100 V2 з ручкою для перенесення, батареєю LiFePO4 та збалансованою потужністю для квартири, роутера й ноутбуків.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "Premium 100 V2"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "anker-757-powerhouse",
    category: "stations",
    brand: "Anker",
    title: "Портативна зарядна станція Anker 757",
    inStock: true,
    rating: "4.9",
    reviewsCount: 27,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 2 200₴",
    variants: [
      { storage: "1229 Wh / 1500 W", price: 12100, oldPrice: 14300 }
    ],
    colors: [
      { name: "Silver / Black (Сріблясто-чорний)", hex: "#475569", img: "img/anker-757-powerhouse.webp" }
    ],
    description: "Надійна зарядна станція Anker 757 PowerHouse (1229 Вт·год / 1500 Вт) з двома зручними ручками, підсвіткою на корпусі та довговічними комірками LiFePO4.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Anker"],
      ["Модель", "757 PowerHouse"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "abok-power-station-2000",
    category: "stations",
    brand: "Інші бренди",
    title: "ABOK Power Station 2000",
    inStock: true,
    rating: "4.9",
    reviewsCount: 12,
    variants: [
      { storage: "2000 Wh / 2000 W", price: 11980 }
    ],
    colors: [
      { name: "Dark Gray (Темно-сірий)", hex: "#334155", img: "img/abok-power-station-2000.webp" }
    ],
    description: "Ємна зарядна станція ABOK Power Station 2000 з інформативним дисплеєм, безліччю роз'ємів AC/USB/DC та високим запасом енергії за доступною ціною.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "ABOK"],
      ["Модель", "Power Station 2000"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "anker-solix-c800",
    category: "stations",
    brand: "Anker",
    title: "Портативна зарядна станція Anker SOLIX C800",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-11%",
    badgeBenefit: "ВИГОДА 1 300₴",
    variants: [
      { storage: "768 Wh / 1200 W", price: 10400, oldPrice: 11700 }
    ],
    colors: [
      { name: "Dark Gray (Темно-сірий)", hex: "#27272a", img: "img/anker-solix-c800.webp" }
    ],
    description: "Компактна зарядна станція Anker SOLIX C800 з ємністю 768 Вт·год, потужністю 1200 Вт (до 1600 Вт з SurgePad) та швидким заряджанням від мережі за 58 хвилин.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Anker"],
      ["Модель", "SOLIX C800"],
      ["Ємність / Потужність", "768 Wh / 1200 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-river-3",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow RIVER 3",
    inStock: true,
    rating: "4.9",
    reviewsCount: 34,
    badgeDiscount: "-6%",
    badgeBenefit: "ВИГОДА 600₴",
    variants: [
      { storage: "245 Wh / 300 W", price: 9500, oldPrice: 10100 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/ecoflow-river-3.webp" }
    ],
    description: "Ультракомпактна зарядна станція EcoFlow RIVER 3 нового покоління на базі GaN-електроніки — ідеальна для живлення роутера, ноутбука, освітлення та гаджетів.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "RIVER 3"],
      ["Ємність / Потужність", "245 Wh / 300 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-river-2-max",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow RIVER 2 Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 41,
    badgeDiscount: "-25%",
    badgeBenefit: "ВИГОДА 3 200₴",
    variants: [
      { storage: "512 Wh / 500 W", price: 9400, oldPrice: 12600 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#374151", img: "img/ecoflow-river-2-max.webp" }
    ],
    description: "Популярна зарядна станція EcoFlow RIVER 2 Max на 512 Вт·год з повною зарядкою за 60 хвилин, LiFePO4 акумулятором та вагою всього 6 кг.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "RIVER 2 Max"],
      ["Ємність / Потужність", "512 Wh / 500 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-premium-30-v2",
    category: "stations",
    brand: "BLUETTI",
    title: "Портативна зарядна станція BLUETTI Premium 30 V2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-21%",
    badgeBenefit: "ВИГОДА 2 400₴",
    variants: [
      { storage: "320 Wh / 600 W", price: 9100, oldPrice: 11500 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/bluetti-premium-30-v2.webp" }
    ],
    description: "Легка та портативна зарядна станція BLUETTI Premium 30 V2 для робочого столу, навчання, підзарядки гаджетів та резервного живлення мережевого обладнання.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "Premium 30 V2"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-ac70",
    category: "stations",
    brand: "BLUETTI",
    title: "Зарядна станція Bluetti AC70 (1000 Вт, 768 Вт·год)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 33,
    variants: [
      { storage: "768 Wh / 1000 W", price: 8900 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/bluetti-ac70.webp" }
    ],
    description: "Збалансована зарядна станція Bluetti AC70 на 768 Вт·год з вихідною потужністю 1000 Вт (режим Power Lifting до 2000 Вт) та зарядкою до 80% за 45 хвилин.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "BLUETTI"],
      ["Модель", "AC70"],
      ["Ємність / Потужність", "768 Вт·год / 1000 Вт"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "jackery-explorer-500",
    category: "stations",
    brand: "Jackery",
    title: "Портативна зарядна станція Jackery Explorer 500",
    inStock: true,
    rating: "4.9",
    reviewsCount: 29,
    badgeDiscount: "-12%",
    badgeBenefit: "ВИГОДА 1 100₴",
    variants: [
      { storage: "518 Wh / 500 W", price: 8300, oldPrice: 9400 }
    ],
    colors: [
      { name: "Black / Orange (Чорно-помаранчевий)", hex: "#ea580c", img: "img/jackery-explorer-500.webp" }
    ],
    description: "Класична портативна зарядна станція Jackery Explorer 500 на 518 Вт·год з тихою роботою, зручною ручкою та надійним живленням техніки до 500 Вт.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "Jackery"],
      ["Модель", "Explorer 500"],
      ["Ємність / Потужність", "518 Wh / 500 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "ecoflow-river-2",
    category: "stations",
    brand: "EcoFlow",
    title: "EcoFlow RIVER 2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 52,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 1 500₴",
    variants: [
      { storage: "256 Wh / 300 W", price: 8200, oldPrice: 9700 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#374151", img: "img/ecoflow-river-2.webp" }
    ],
    description: "Легка й доступна зарядна станція EcoFlow RIVER 2 вагою всього 3.5 кг з LiFePO4 батареєю на 256 Вт·год та заряджанням від розетки за 60 хвилин.",
    specsFull: [
      ["Категорія", "Зарядні станції"],
      ["Бренд", "EcoFlow"],
      ["Модель", "RIVER 2"],
      ["Ємність / Потужність", "256 Wh / 300 W"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

    // ================= TV / Монітори =================
  {
    id: "monitor-27-gigabyte-mo27q28g-gaming",
    category: "tv",
    brand: "Gigabyte",
    title: "Монітор 27\" Gigabyte MO27Q28G Gaming",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 855₴",
    variants: [
      { storage: "27\" / Gaming Monitor", price: 25700, oldPrice: 29555 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#1e293b", img: "img/monitor-27-gigabyte-mo27q28g-gaming.webp" }
    ],
    description: "27-дюймовий ігровий монітор Gigabyte MO27Q28G з високою плавністю зображення, чіткою деталізацією та низькою затримкою для динамічних ігор і щоденної роботи.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "Gigabyte"],
      ["Модель", "MO27Q28G Gaming"],
      ["Діагональ екрана", "27\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-27-samsung-odyssey-oled-g6",
    category: "tv",
    brand: "Samsung",
    title: "Монітор 27\" Samsung Odyssey OLED G6",
    inStock: true,
    rating: "4.9",
    reviewsCount: 22,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 832₴",
    variants: [
      { storage: "27\" OLED / Gaming Monitor", price: 25550, oldPrice: 29382 }
    ],
    colors: [
      { name: "Silver / Black (Сріблясто-чорний)", hex: "#334155", img: "img/monitor-27-samsung-odyssey-oled-g6.webp" }
    ],
    description: "27-дюймовий OLED-монітор серії Samsung Odyssey G6 з глибоким чорним, миттєвим відгуком і яскравою картинкою для ігор та мультимедіа.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "Samsung"],
      ["Модель", "Odyssey OLED G6"],
      ["Діагональ екрана", "27\" OLED"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-24-5-benq-zowie-xl2566k-full-hd-tn-360hz",
    category: "tv",
    brand: "BenQ Zowie",
    title: "Монітор 24.5\" BenQ Zowie XL2566K Full HD TN 360 Гц",
    inStock: true,
    rating: "4.9",
    reviewsCount: 27,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 705₴",
    variants: [
      { storage: "24.5\" / Full HD / TN / 360 Гц", price: 24700, oldPrice: 28405 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#111827", img: "img/monitor-24-5-benq-zowie-xl2566k-full-hd-tn-360hz.webp" }
    ],
    description: "Кіберспортивний 24.5-дюймовий монітор BenQ Zowie XL2566K з частотою оновлення 360 Гц, матрицею TN та захисними крилами для максимальної концентрації у шутерах.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "BenQ Zowie"],
      ["Модель", "XL2566K"],
      ["Діагональ / Частота", "24.5\" / 360 Гц"],
      ["Матриця", "TN, Full HD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-27-gigabyte-mo27q2a-gaming-monitor",
    category: "tv",
    brand: "Gigabyte",
    title: "Монітор 27\" Gigabyte MO27Q2A Gaming Monitor",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 944₴",
    variants: [
      { storage: "27\" / Gaming Monitor", price: 19560, oldPrice: 22504 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#1f2937", img: "img/monitor-27-gigabyte-mo27q2a-gaming-monitor.webp" }
    ],
    description: "27-дюймовий ігровий монітор Gigabyte MO27Q2A зі зручною ергономічною підставкою та чітким зображенням для ігор, навчання і роботи.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "Gigabyte"],
      ["Модель", "MO27Q2A Gaming Monitor"],
      ["Діагональ екрана", "27\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-27-samsung-odyssey-oled-g5",
    category: "tv",
    brand: "Samsung",
    title: "Монітор 27\" Samsung Odyssey OLED G5",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 527₴",
    variants: [
      { storage: "27\" OLED / Gaming Monitor", price: 16780, oldPrice: 19307 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/monitor-27-samsung-odyssey-oled-g5.webp" }
    ],
    description: "27-дюймовий OLED-монітор лінійки Samsung Odyssey G5 з контрастною картинкою, плавним виведенням кадрів та продуманим дизайном для ігрового сетапу.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "Samsung"],
      ["Модель", "Odyssey OLED G5"],
      ["Діагональ екрана", "27\" OLED"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-27-asus-rog-strix-xg27ucgr-gen2",
    category: "tv",
    brand: "ASUS",
    title: "Монітор 27\" ASUS ROG Strix XG27UCGR Gen2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 1 867₴",
    variants: [
      { storage: "27\" / ROG Strix Gen2", price: 12450, oldPrice: 14317 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/monitor-27-asus-rog-strix-xg27ucgr-gen2.webp" }
    ],
    description: "27-дюймовий монітор серії ASUS ROG Strix XG27UCGR Gen2 з фірмовим геймерським стилем, стабільною передачею кольору та швидким відгуком.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "ASUS"],
      ["Модель", "ROG Strix XG27UCGR Gen2"],
      ["Діагональ екрана", "27\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-49-samsung-odyssey-g9-g91f-dqhd",
    category: "tv",
    brand: "Samsung",
    title: "Монітор 49\" Samsung Odyssey G9 G91F DQHD",
    inStock: true,
    rating: "4.9",
    reviewsCount: 12,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 183₴",
    variants: [
      { storage: "49\" DQHD / Ultrawide", price: 33890, oldPrice: 39073 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#111827", img: "img/monitor-49-samsung-odyssey-g9-g91f-dqhd.webp" }
    ],
    description: "Ультраширокий 49-дюймовий вигнутий монітор Samsung Odyssey G9 G91F DQHD, який замінює два повноцінні екрани в іграх, монтажі та багатозадачній роботі.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "Samsung"],
      ["Модель", "Odyssey G9 G91F"],
      ["Діагональ / Формат", "49\" DQHD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-26-5-asus-rog-strix-oled-xg27acdng",
    category: "tv",
    brand: "ASUS",
    title: "Монітор 26.5\" ASUS ROG Strix OLED XG27ACDNG",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 735₴",
    variants: [
      { storage: "26.5\" OLED / ROG Strix", price: 31570, oldPrice: 36305 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/monitor-26-5-asus-rog-strix-oled-xg27acdng.webp" }
    ],
    description: "26.5-дюймовий OLED-монітор ASUS ROG Strix XG27ACDNG з чіткою картинкою, насиченими кольорами та швидким відгуком для змагальних і синглових ігор.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "ASUS"],
      ["Модель", "ROG Strix OLED XG27ACDNG"],
      ["Діагональ екрана", "26.5\" OLED"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-26-7-alienware-aw2725df-2k-oled-360hz",
    category: "tv",
    brand: "Alienware",
    title: "Монітор 26.7\" Alienware AW2725DF 2K OLED 360 Гц",
    inStock: true,
    rating: "4.9",
    reviewsCount: 17,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 467₴",
    variants: [
      { storage: "26.7\" 2K OLED / 360 Гц", price: 29780, oldPrice: 34247 }
    ],
    colors: [
      { name: "Dark Side of the Moon (Чорний)", hex: "#111827", img: "img/monitor-26-7-alienware-aw2725df-2k-oled-360hz.webp" }
    ],
    description: "26.7-дюймовий 2K OLED-монітор Alienware AW2725DF з частотою 360 Гц — поєднує високу роздільну здатність, переваги OLED та кіберспортивну плавність.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "Alienware"],
      ["Модель", "AW2725DF"],
      ["Діагональ / Частота", "26.7\" 2K OLED / 360 Гц"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "monitor-27-dell-alienware-aw2725df-qd-oled",
    category: "tv",
    brand: "Dell",
    title: "Монітор 27\" Dell Alienware AW2725DF QD-OLED",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 365₴",
    variants: [
      { storage: "27\" QD-OLED / Gaming Monitor", price: 29100, oldPrice: 33465 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/monitor-27-dell-alienware-aw2725df-qd-oled.webp" }
    ],
    description: "27-дюймовий монітор Dell Alienware AW2725DF на базі панелі QD-OLED з яскравими відтінками, глибоким контрастом і плавною картинкою для ігор та роботи з графікою.",
    specsFull: [
      ["Категорія", "TV / Монітори"],
      ["Бренд", "Dell"],
      ["Модель", "Alienware AW2725DF QD-OLED"],
      ["Діагональ екрана", "27\" QD-OLED"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
    // ================= Ноутбуки =================
  {
    id: "asus-rog-strix-scar-18-2025-g835lx",
    category: "laptops",
    brand: "ASUS",
    title: "Ноутбук ASUS ROG Strix SCAR 18 (2025) G835LX",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 12 705₴",
    variants: [
      { storage: "18\" / 32 GB / 1 TB SSD", price: 84700, oldPrice: 97405 }
    ],
    colors: [
      { name: "Off Black (Чорний)", hex: "#1e293b", img: "img/asus-rog-strix-scar-18-2025-g835lx.webp" }
    ],
    description: "Топовий 18-дюймовий ігровий ноутбук лінійки ROG Strix SCAR 2025 року для максимального FPS у сучасних іграх, важкого 3D-рендерингу та стримінгу. Великий екран, просунуте охолодження та агресивний геймерський дизайн.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "ASUS ROG Strix SCAR 18 (2025)"],
      ["Модель", "G835LX"],
      ["Діагональ екрана", "18\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "asus-tuf-gaming-a16-fa608um",
    category: "laptops",
    brand: "ASUS",
    title: "Ноутбук ASUS TUF Gaming A16 FA608UM",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 8 590₴",
    variants: [
      { storage: "16\" / 16 GB / 1 TB SSD", price: 57330, oldPrice: 65920 }
    ],
    colors: [
      { name: "Jaeger Gray (Сірий)", hex: "#374151", img: "img/asus-tuf-gaming-a16-fa608um.webp" }
    ],
    description: "Продуктивний 16-дюймовий ігровий ноутбук серії TUF Gaming на базі платформи AMD з витривалим корпусом та ефективною системою охолодження для стабільної роботи під навантаженням.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "ASUS TUF Gaming A16"],
      ["Модель", "FA608UM"],
      ["Діагональ екрана", "16\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "asus-rog-strix-g16-2025-g614pm",
    category: "laptops",
    brand: "ASUS",
    title: "Ноутбук ASUS ROG Strix G16 (2025) G614PM-RV15",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 6 690₴",
    variants: [
      { storage: "16\" / 16 GB / 1 TB SSD", price: 44600, oldPrice: 51290 }
    ],
    colors: [
      { name: "Eclipse Gray (Сірий)", hex: "#334155", img: "img/asus-rog-strix-g16-2025-g614pm.webp" }
    ],
    description: "Сучасний 16-дюймовий ноутбук серії ROG Strix G 2025 року з плавним екраном, підсвіткою клавіатури та збалансованою потужністю для кіберспорту, ААА-ігор і щоденних задач.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "ASUS ROG Strix G16 (2025)"],
      ["Модель", "G614PM-RV15"],
      ["Діагональ екрана", "16\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "msi-cyborg-15-a13vf-rtx4060",
    category: "laptops",
    brand: "MSI",
    title: "MSI Cyborg 15 A13VF RTX 4060/i7-13620H/16/512GB",
    inStock: true,
    rating: "4.9",
    reviewsCount: 23,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 999₴",
    variants: [
      { storage: "15.6\" / 16 GB / 512 GB SSD", price: 39999, oldPrice: 45998 }
    ],
    colors: [
      { name: "Translucent Black (Напівпрозорий чорний)", hex: "#1f2937", img: "img/msi-cyborg-15-a13vf-rtx4060.webp" }
    ],
    description: "Легший і тонший ігровий ноутбук з процесором Intel Core i7-13620H, відеокартою NVIDIA GeForce RTX 4060, 16 ГБ оперативної пам'яті та SSD на 512 ГБ. Підійде для ігор з DLSS, монтажу та навчання.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Процесор", "Intel Core i7-13620H"],
      ["Відеокарта", "NVIDIA GeForce RTX 4060"],
      ["Оперативна пам'ять", "16 ГБ"],
      ["Накопичувач", "512 ГБ SSD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "asus-tuf-gaming-f16-fx607vjb",
    category: "laptops",
    brand: "ASUS",
    title: "Ноутбук ASUS TUF Gaming F16 FX607VJB",
    inStock: true,
    rating: "4.9",
    reviewsCount: 12,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 625₴",
    variants: [
      { storage: "16\" / 16 GB / 512 GB SSD", price: 37499, oldPrice: 43124 }
    ],
    colors: [
      { name: "Mecha Gray (Сірий)", hex: "#4b5563", img: "img/asus-tuf-gaming-f16-fx607vjb.webp" }
    ],
    description: "Надійний 16-дюймовий геймерський ноутбук серії TUF F16 зі зручним форматом екрана 16:10, міцною конструкцією та стабільною продуктивністю у багатозадачності й іграх.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "ASUS TUF Gaming F16"],
      ["Модель", "FX607VJB"],
      ["Діагональ екрана", "16\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "lenovo-legion-pro-7i-16iax10h",
    category: "laptops",
    brand: "Lenovo",
    title: "LENOVO LEGION PRO 7i 16IAX10H",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 250₴",
    variants: [
      { storage: "16\" / 32 GB / 1 TB SSD", price: 35000, oldPrice: 40250 }
    ],
    colors: [
      { name: "Eclipse Black (Чорний)", hex: "#111827", img: "img/lenovo-legion-pro-7i-16iax10h.webp" }
    ],
    description: "16-дюймовий ігровий ноутбук лінійки Legion Pro з акцентом на високу продуктивність, продумане охолодження та комфортну клавіатуру для тривалих ігрових і робочих сесій.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "Lenovo Legion Pro 7i"],
      ["Модель", "16IAX10H"],
      ["Діагональ екрана", "16\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "msi-crosshair-18-hx-ai-a2xwgkg",
    category: "laptops",
    brand: "MSI",
    title: "Ноутбук MSI Crosshair 18 HX AI (A2XWGKG-012US)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 10,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 205₴",
    variants: [
      { storage: "18\" / 32 GB / 1 TB SSD", price: 34700, oldPrice: 39905 }
    ],
    colors: [
      { name: "Cosmos Gray (Сірий)", hex: "#374151", img: "img/msi-crosshair-18-hx-ai-a2xwgkg.webp" }
    ],
    description: "Великий 18-дюймовий ноутбук серії Crosshair з підтримкою AI-функцій та потужною платформою для ігор, роботи з графікою та комфортного домашнього використання без зовнішнього монітора.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "MSI Crosshair 18 HX AI"],
      ["Модель", "A2XWGKG-012US"],
      ["Діагональ екрана", "18\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "asus-vivobook-pro-15-oled",
    category: "laptops",
    brand: "ASUS",
    title: "Ноутбук 15.6\" Asus VivoBook Pro 15 OLED",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 905₴",
    variants: [
      { storage: "15.6\" OLED / 16 GB / 512 GB SSD", price: 32700, oldPrice: 37605 }
    ],
    colors: [
      { name: "Quiet Blue (Темно-синій)", hex: "#1e293b", img: "img/asus-vivobook-pro-15-oled.webp" }
    ],
    description: "15.6-дюймовий ноутбук з яскравим OLED-дисплеєм, насиченою передачею кольору та глибоким чорним. Чудовий варіант для роботи з фото/відео, дизайну, коду та перегляду контенту.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Дисплей", "15.6\" OLED"],
      ["Серія", "Asus VivoBook Pro 15"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "acer-nitro-lite-nl16-71g-56p7",
    category: "laptops",
    brand: "Acer",
    title: "Ноутбук Acer Nitro Lite (NL16-71G-56P7) Shale",
    inStock: true,
    rating: "4.9",
    reviewsCount: 11,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 728₴",
    variants: [
      { storage: "16\" 165Hz / i5-13420H / RTX 3050", price: 31520, oldPrice: 36248 }
    ],
    colors: [
      { name: "Shale Black (Сланцево-чорний)", hex: "#27272a", img: "img/acer-nitro-lite-nl16-71g-56p7.webp" }
    ],
    description: "16-дюймовий ноутбук лінійки Nitro Lite у стриманому сірому виконанні. Поєднує ігрові можливості, швидкий відгук і зручність для щоденної роботи та навчання.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "Acer Nitro Lite"],
      ["Модель", "NL16-71G-56P7"],
      ["Діагональ екрана", "16\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "msi-thin-15-b13uc-3447xua",
    category: "laptops",
    brand: "MSI",
    title: "Ноутбук MSI Thin 15 B13UC (B13UC-3447XUA)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 713₴",
    variants: [
      { storage: "15.6\" 144Hz / 16 GB / 512 GB SSD", price: 31420, oldPrice: 36133 }
    ],
    colors: [
      { name: "Cosmos Gray (Сірий)", hex: "#3f3f46", img: "img/msi-thin-15-b13uc-3447xua.webp" }
    ],
    description: "Компактний і легкий 15.6-дюймовий ноутбук серії Thin 15 для тих, кому потрібен універсальний пристрій для навчання, проєктів і популярних ігор без зайвої ваги.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "MSI Thin 15 B13UC"],
      ["Модель", "B13UC-3447XUA"],
      ["Діагональ екрана", "15.6\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "acer-nitro-v-16-ai-anv16-42-r12v",
    category: "laptops",
    brand: "Acer",
    title: "Ноутбук Acer Nitro V 16 AI ANV16-42-R12V Shale",
    inStock: true,
    rating: "4.9",
    reviewsCount: 13,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 696₴",
    variants: [
      { storage: "16\" 180Hz / RTX 3050", price: 31310, oldPrice: 36006 }
    ],
    colors: [
      { name: "Shale Black (Сланцево-чорний)", hex: "#27272a", img: "img/acer-nitro-v-16-ai-anv16-42-r12v.webp" }
    ],
    description: "Сучасний 16-дюймовий ноутбук серії Nitro V 16 з підтримкою AI-сценаріїв, швидким дисплеєм та збалансованим залізом для ігор, стримінгу й активної багатозадачності.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "Acer Nitro V 16 AI"],
      ["Модель", "ANV16-42-R12V"],
      ["Діагональ екрана", "16\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "asus-tuf-gaming-a15-fa506ncg",
    category: "laptops",
    brand: "ASUS",
    title: "Ноутбук ASUS TUF Gaming A15 FA506NCG",
    inStock: true,
    rating: "4.9",
    reviewsCount: 27,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 374₴",
    variants: [
      { storage: "15.6\" / RTX 3050 / 16 GB / 512 GB SSD", price: 29160, oldPrice: 33534 }
    ],
    colors: [
      { name: "Graphite Black (Графітово-чорний)", hex: "#1f2937", img: "img/asus-tuf-gaming-a15-fa506ncg.webp" }
    ],
    description: "Перевірений 15.6-дюймовий ігровий ноутбук лінійки TUF Gaming A15 з витривалим корпусом, фірмовим охолодженням і стабільною продуктивністю у повсякденних задачах та іграх.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "ASUS TUF Gaming A15"],
      ["Модель", "FA506NCG"],
      ["Діагональ екрана", "15.6\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "lenovo-loq-15arp9-83jc00ntra",
    category: "laptops",
    brand: "Lenovo",
    title: "Ноутбук Lenovo LOQ 15ARP9 (83JC00NTRA)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 20,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 302₴",
    variants: [
      { storage: "15.6\" 144Hz / RTX 3050", price: 28680, oldPrice: 32982 }
    ],
    colors: [
      { name: "Luna Grey (Сірий)", hex: "#4b5563", img: "img/lenovo-loq-15arp9-83jc00ntra.webp" }
    ],
    description: "15.6-дюймовий ноутбук серії Lenovo LOQ з хорошим співвідношенням ціни та продуктивності, акуратним дизайном і зручною клавіатурою для ігор, коду та навчання.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "Lenovo LOQ 15ARP9"],
      ["Модель", "83JC00NTRA"],
      ["Діагональ екрана", "15.6\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "acer-aspire-lite-al15-54p-53sq",
    category: "laptops",
    brand: "Acer",
    title: "Ноутбук Acer Aspire Lite AL15-54P-53SQ",
    inStock: true,
    rating: "4.9",
    reviewsCount: 17,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 311₴",
    variants: [
      { storage: "15.6\" / Core Ultra 5 / 16 GB / 512 GB SSD", price: 15410, oldPrice: 17721 }
    ],
    colors: [
      { name: "Silver (Сріблястий)", hex: "#cbd5e1", img: "img/acer-aspire-lite-al15-54p-53sq.webp" }
    ],
    description: "Легкий і практичний 15-дюймовий ноутбук для офісу, навчання, браузера, документів і відеодзвінків. Оптимальний варіант без переплати за зайву ігрову потужність.",
    specsFull: [
      ["Категорія", "Ноутбуки"],
      ["Серія", "Acer Aspire Lite"],
      ["Модель", "AL15-54P-53SQ"],
      ["Діагональ екрана", "15.6\""],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= Побутова техніка / Audio / Batteries =================
  {
    id: "portativniy-konditsioner-ecoflow-wave-3",
    category: "appliances",
    brand: "EcoFlow",
    title: "Портативний кондиціонер EcoFlow Wave 3",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 249₴",
    variants: [
      { storage: "Wave 3 / Portable AC", price: 34999, oldPrice: 40248 }
    ],
    colors: [
      { name: "Dark Gray / Black (Темно-сірий)", hex: "#374151", img: "img/portativniy-konditsioner-ecoflow-wave-3.webp" }
    ],
    description: "Портативний кондиціонер EcoFlow Wave 3 для швидкого охолодження та обігріву в кімнаті, кемпері, авто або на виїзді без стаціонарного монтажу.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "EcoFlow"],
      ["Модель", "Wave 3"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
    {
    id: "pralno-sushilna-mashina-samsung",
    category: "appliances",
    brand: "Samsung",
    title: "Прально-сушильна машина Samsung",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-10%",
    badgeBenefit: "ВИГОДА 4 001₴",
    variants: [
      { storage: "Washer-Dryer / Black", price: 35999, oldPrice: 40000 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#1e293b", img: "img/pralno-sushilna-mashina-samsung.webp" }
    ],
    description: "Містка прально-сушильна машина Samsung у стильному чорному корпусі — поєднує делікатне прання та ефективне сушіння білизни в одному пристрої.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Samsung"],
      ["Тип", "Прально-сушильна машина"],
      ["Колір", "Чорний"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "sushilna-mashina-electrolux-ew6d394ou",
    category: "appliances",
    brand: "Electrolux",
    title: "Сушильна машина Electrolux EW6D394OU",
    inStock: true,
    rating: "5.0",
    reviewsCount: 13,
    badgeDiscount: "-7%",
    badgeBenefit: "ВИГОДА 2 600₴",
    variants: [
      { storage: "9 кг / Тепловий насос", price: 35099, oldPrice: 37699 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/sushilna-mashina-electrolux-ew6d394ou.webp" }
    ],
    description: "Сушильна машина Electrolux EW6D394OU з технологією теплового насоса, максимальним завантаженням до 9 кг та 12 програмами сушіння для дбайливого догляду за будь-якими тканинами.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Electrolux"],
      ["Модель", "EW6D394OU"],
      ["Технологія сушіння", "Тепловий насос"],
      ["Максимальне завантаження", "9 кг"],
      ["Кількість програм", "12"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "pralna-mashina-lg-f2x5fs5w",
    category: "appliances",
    brand: "LG",
    title: "Пральна машина LG F2X5FS5W",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-8%",
    badgeBenefit: "ВИГОДА 2 451₴",
    variants: [
      { storage: "F2X5FS5W / White", price: 26999, oldPrice: 29450 }
    ],
    colors: [
      { name: "White / Black Door (Білий)", hex: "#f8fafc", img: "img/pralna-mashina-lg-f2x5fs5w.webp" }
    ],
    description: "Надійна пральна машина LG F2X5FS5W із сучасним дисплеєм, зручним керуванням та тихою роботою для щоденного якісного прання.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "LG"],
      ["Модель", "F2X5FS5W"],
      ["Колір", "Білий"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "pralna-mashina-z-sushkoyu-gorenje-wd2pa854adw-ua",
    category: "appliances",
    brand: "Gorenje",
    title: "Пральна машина з сушкою Gorenje WD2PA854ADW/UA",
    inStock: true,
    rating: "4.6",
    reviewsCount: 70,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 885₴",
    variants: [
      { storage: "8 кг / Інвертор / 1400 об/хв", price: 25999, oldPrice: 29884 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/pralna-mashina-z-sushkoyu-gorenje-wd2pa854adw-ua.webp" }
    ],
    description: "Пральна машина з сушкою Gorenje WD2PA854ADW/UA з інверторним двигуном, завантаженням білизни до 8 кг, LED-дисплеєм та підтримкою керування зі смартфона ConnectLife.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Gorenje"],
      ["Модель", "WD2PA854ADW/UA"],
      ["Максимальне завантаження", "8 кг"],
      ["Тип двигуна", "Інверторний"],
      ["Особливості", "LED-дисплей, Wi-Fi (ConnectLife)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "portativniy-konditsioner-ecoflow-wave-2",
    category: "appliances",
    brand: "EcoFlow",
    title: "Портативний кондиціонер EcoFlow Wave 2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 005₴",
    variants: [
      { storage: "Wave 2 / Portable AC", price: 26700, oldPrice: 30705 }
    ],
    colors: [
      { name: "Dark Gray / Black (Темно-сірий)", hex: "#334155", img: "img/portativniy-konditsioner-ecoflow-wave-2.webp" }
    ],
    description: "Компактний портативний кондиціонер EcoFlow Wave 2 з режимами охолодження та обігріву для квартири, фургона, намету або поїздок.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "EcoFlow"],
      ["Модель", "Wave 2"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "robot-pilosos-dyson-360-vis-nav-nickel-blue",
    category: "appliances",
    brand: "Dyson",
    title: "Робот-пилосос Dyson 360 Vis Nav Nickel Blue",
    inStock: true,
    rating: "4.9",
    reviewsCount: 12,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 415₴",
    variants: [
      { storage: "360 Vis Nav / Nickel Blue", price: 22770, oldPrice: 26185 }
    ],
    colors: [
      { name: "Nickel Blue (Синій / Нікель)", hex: "#3b4cca", img: "img/robot-pilosos-dyson-360-vis-nav-nickel-blue.webp" }
    ],
    description: "Робот-пилосос Dyson 360 Vis Nav Nickel Blue з оглядом 360 градусів, потужним всмоктуванням і широкою щіткою для якісного щоденного прибирання.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Dyson"],
      ["Модель", "360 Vis Nav"],
      ["Колір", "Nickel Blue"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "pilosos-dyson-v12-detect-slim-absolute",
    category: "appliances",
    brand: "Dyson",
    title: "Пилосос Dyson V12 Detect Slim Absolute",
    inStock: true,
    rating: "4.9",
    reviewsCount: 23,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 328₴",
    variants: [
      { storage: "V12 Detect Slim Absolute", price: 22190, oldPrice: 25518 }
    ],
    colors: [
      { name: "Nickel / Purple (Сріблястий / Фіолетовий)", hex: "#6b7280", img: "img/pilosos-dyson-v12-detect-slim-absolute.webp" }
    ],
    description: "Легкий бездротовий пилосос Dyson V12 Detect Slim Absolute з підсвіткою пилу, датчиком частинок та зручною комплектацією для сухого прибирання.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Dyson"],
      ["Модель", "V12 Detect Slim Absolute"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "batareya-dlya-portativnogo-konditsionera-ecoflow-wave",
    category: "batteries",
    brand: "appliances",
    title: "Батарея для портативного кондиціонера EcoFlow Wave",
    inStock: true,
    rating: "4.9",
    reviewsCount: 11,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 270₴",
    variants: [
      { storage: "Add-on Battery / EcoFlow Wave", price: 21800, oldPrice: 25070 }
    ],
    colors: [
      { name: "Dark Gray (Темно-сірий)", hex: "#27272a", img: "img/batareya-dlya-portativnogo-konditsionera-ecoflow-wave.webp" }
    ],
    description: "Додаткова акумуляторна батарея EcoFlow Wave для автономної роботи портативного кондиціонера без прив'язки до розетки.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "Портативні кондиціонери EcoFlow Wave"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "stayler-vipryamitel-dyson-airstrait-ht01",
    category: "appliances",
    brand: "Dyson",
    title: "Стайлер-випрямляч Dyson Airstrait HT01",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 1 965₴",
    variants: [
      { storage: "HT01 / Strawberry Bronze", price: 19100, oldPrice: 21065 }
    ],
    colors: [
      { name: "Strawberry Bronze / Blush Pink", hex: "#e8b4a2", img: "img/stayler-vipryamitel-dyson-airstrait-ht01.webp" }
    ],
    description: "Стайлер-випрямляч Dyson Airstrait HT01 для вирівнювання та сушіння волосся спрямованим потоком повітря без гарячих пластин.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Dyson"],
      ["Модель", "Airstrait HT01"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "fen-dyson-supersonic-nural-hd16-pastel-pink",
    category: "appliances",
    brand: "Dyson",
    title: "Фен Dyson Supersonic Nural HD16 Pastel Pink",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 644₴",
    variants: [
      { storage: "HD16 / Pastel Pink", price: 17630, oldPrice: 20274 }
    ],
    colors: [
      { name: "Pastel Pink / Rose Gold", hex: "#ecc5b8", img: "img/fen-dyson-supersonic-nural-hd16-pastel-pink.webp" }
    ],
    description: "Фен Dyson Supersonic Nural HD16 Pastel Pink з інтелектуальним контролем температури та захистом шкіри голови й блиску волосся.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Dyson"],
      ["Модель", "Supersonic Nural HD16"],
      ["Колір", "Pastel Pink"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "fen-dyson-hd07-supersonic-iron-fuchsia",
    category: "appliances",
    brand: "Dyson",
    title: "Фен Dyson HD07 Supersonic Iron/Fuchsia",
    inStock: true,
    rating: "4.9",
    reviewsCount: 26,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 610₴",
    variants: [
      { storage: "HD07 / Iron/Fuchsia", price: 17400, oldPrice: 20010 }
    ],
    colors: [
      { name: "Iron / Fuchsia (Сірий / Фуксія)", hex: "#4b5563", img: "img/fen-dyson-hd07-supersonic-iron-fuchsia.webp" }
    ],
    description: "Популярний фен Dyson HD07 Supersonic Iron/Fuchsia з швидким сушінням, захистом від перегріву та насадками для укладки.",
    specsFull: [
      ["Категорія", "Побутова техніка"],
      ["Бренд", "Dyson"],
      ["Модель", "HD07 Supersonic"],
      ["Колір", "Iron / Fuchsia"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-iz-vbudovanim-ochisnikom-povitrya-dyson-zone",
    category: "appliances",
    brand: "Dyson",
    title: "Навушники з вбудованим очисником повітря Dyson Zone",
    inStock: true,
    rating: "4.9",
    reviewsCount: 10,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 040₴",
    variants: [
      { storage: "Dyson Zone / Prussian Blue", price: 13660, oldPrice: 15700 }
    ],
    colors: [
      { name: "Prussian Blue / Copper (Синій / Мідний)", hex: "#1e3a5f", img: "img/navushniki-iz-vbudovanim-ochisnikom-povitrya-dyson-zone.webp" }
    ],
    description: "Бездротові навушники з активним шумозаглушенням та знімним модулем очищення повітря Dyson Zone для поїздок і прогулянок містом.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Dyson"],
      ["Модель", "Dyson Zone"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= Гаджети =================
  {
    id: "smart-godinnik-apple-watch-ultra-3-gps",
    category: "gadgets",
    brand: "Apple",
    title: "Смарт-годинник Apple Watch Ultra 3 GPS + Cellular",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 5 072₴",
    variants: [
      { storage: "49 mm / GPS + Cellular", price: 33810, oldPrice: 38882 }
    ],
    colors: [
      { name: "Black Titanium / Ocean Band", hex: "#27272a", img: "img/smart-godinnik-apple-watch-ultra-3-gps.webp" }
    ],
    description: "Смарт-годинник Apple Watch Ultra 3 GPS + Cellular у міцному титановому корпусі для активного відпочинку, спорту, тренувань та автономних сповіщень і зв'язку.",
    specsFull: [
      ["Категорія", "Гаджети"],
      ["Бренд", "Apple"],
      ["Модель", "Watch Ultra 3"],
      ["Зв'язок", "GPS + Cellular"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "smart-godinnik-apple-watch-series-11-gps",
    category: "gadgets",
    brand: "Apple",
    title: "Смарт-годинник Apple Watch Series 11 GPS",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 136₴",
    variants: [
      { storage: "GPS / Aluminum", price: 14240, oldPrice: 16376 }
    ],
    colors: [
      { name: "Jet Black / Sport Band", hex: "#18181b", img: "img/smart-godinnik-apple-watch-series-11-gps.webp" }
    ],
    description: "Смарт-годинник Apple Watch Series 11 GPS з тонким корпусом, яскравим дисплеєм та функціями відстеження пульсу, сну, активності й тренувань щодня.",
    specsFull: [
      ["Категорія", "Гаджети"],
      ["Бренд", "Apple"],
      ["Модель", "Watch Series 11"],
      ["Зв'язок", "GPS"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "smart-godinnik-apple-watch-se-3-gps-40-44mm",
    category: "gadgets",
    brand: "Apple",
    title: "Смарт-годинник Apple Watch SE 3 GPS 40/44mm",
    inStock: true,
    rating: "4.9",
    reviewsCount: 25,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 1 313₴",
    variants: [
      { storage: "40/44 mm / GPS", price: 8759, oldPrice: 10072 }
    ],
    colors: [
      { name: "Midnight / Sport Band", hex: "#1e293b", img: "img/smart-godinnik-apple-watch-se-3-gps-40-44mm.webp" }
    ],
    description: "Смарт-годинник Apple Watch SE 3 GPS 40/44mm — практичний вибір на кожен день з основними датчиками здоров'я, тренуваннями, сповіщеннями та швидкою роботою в екосистемі Apple.",
    specsFull: [
      ["Категорія", "Гаджети"],
      ["Бренд", "Apple"],
      ["Модель", "Watch SE 3"],
      ["Розмір корпусу", "40/44 mm"],
      ["Зв'язок", "GPS"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= Геймінг =================
  {
    id: "playstation-5-pro-2tb-disc-drive-dualsense",
    category: "gaming",
    brand: "Sony",
    title: "PlayStation 5 Pro 2TB + Disc Drive + DualSense",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 541₴",
    variants: [
      { storage: "2 TB / Pro + Disc Drive + DualSense", price: 23610, oldPrice: 27151 }
    ],
    colors: [
      { name: "White / Black (Біло-чорний)", hex: "#f8fafc", img: "img/playstation-5-pro-2tb-disc-drive-dualsense.webp" }
    ],
    description: "Максимальний комплект ігрової консолі PlayStation 5 Pro на 2 ТБ із знімним дисководом Disc Drive та бездротовим контролером DualSense для ігор у 4K з високою частотою кадрів.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "Sony"],
      ["Модель", "PlayStation 5 Pro 2TB"],
      ["Комплектація", "Консоль 2TB, Disc Drive, DualSense"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "playstation-5-slim-disc-edition-1tb-dualsense",
    category: "gaming",
    brand: "PlayStation",
    title: "PlayStation 5 Slim Disc Edition 1TB + DualSense",
    inStock: true,
    rating: "4.9",
    reviewsCount: 24,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 2 400₴",
    variants: [
      { storage: "1 TB / Slim Disc Edition + 2x DualSense", price: 19600, oldPrice: 22000 }
    ],
    colors: [
      { name: "White / Black (Біло-чорний)", hex: "#f8fafc", img: "img/playstation-5-slim-disc-edition-1tb-dualsense.webp" }
    ],
    description: "Компактна ігрова консоль PlayStation 5 Slim з дисководом, накопичувачем на 1 ТБ та додатковим геймпадом DualSense для гри вдвох.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "PlayStation"],
      ["Модель", "PS5 Slim Disc Edition 1TB"],
      ["Накопичувач", "1 TB SSD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "microsoft-xbox-series-x-1tb",
    category: "gaming",
    brand: "Microsoft",
    title: "Microsoft Xbox Series X 1TB",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 899₴",
    variants: [
      { storage: "1 TB / Disc Edition", price: 19330, oldPrice: 22229 }
    ],
    colors: [
      { name: "Carbon Black (Чорний)", hex: "#18181b", img: "img/microsoft-xbox-series-x-1tb.webp" }
    ],
    description: "Флагманська ігрова консоль Microsoft Xbox Series X з дисководом, швидким SSD на 1 ТБ, підтримкою 4K 120 FPS та бездротовим геймпадом у комплекті.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "Microsoft"],
      ["Модель", "Xbox Series X 1TB"],
      ["Накопичувач", "1 TB SSD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "playstation-5-disc-edition-1tb-dualsense-wireless",
    category: "gaming",
    brand: "PlayStation",
    title: "PlayStation 5 Disc Edition 1TB DualSense Wireless",
    inStock: true,
    rating: "4.9",
    reviewsCount: 27,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 3 345₴",
    variants: [
      { storage: "1 TB / Disc Edition + DualSense", price: 19300, oldPrice: 22645 }
    ],
    colors: [
      { name: "White / Black (Біло-чорний)", hex: "#f8fafc", img: "img/playstation-5-disc-edition-1tb-dualsense-wireless.webp" }
    ],
    description: "Ігрова консоль PlayStation 5 Disc Edition з вбудованим оптичним приводом, швидким SSD на 1 ТБ та бездротовими контролерами DualSense Wireless.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "PlayStation"],
      ["Модель", "PS5 Disc Edition 1TB"],
      ["Накопичувач", "1 TB SSD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "microsoft-xbox-series-x-1tb-all-digital-robot-white",
    category: "gaming",
    brand: "Microsoft",
    title: "Microsoft Xbox Series X 1TB All-Digital Robot White",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 784₴",
    variants: [
      { storage: "1 TB / All-Digital / Robot White", price: 18560, oldPrice: 21344 }
    ],
    colors: [
      { name: "Robot White (Білий)", hex: "#f1f5f9", img: "img/microsoft-xbox-series-x-1tb-all-digital-robot-white.webp" }
    ],
    description: "Цифрова версія консолі нового покоління Microsoft Xbox Series X 1TB All-Digital у стильному білому корпусі Robot White для швидкого запуску ігор у 4K.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "Microsoft"],
      ["Модель", "Xbox Series X 1TB All-Digital"],
      ["Колір", "Robot White"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "microsoft-xbox-series-s-512gb-white",
    category: "gaming",
    brand: "Microsoft",
    title: "Microsoft Xbox Series S 512GB White",
    inStock: true,
    rating: "4.9",
    reviewsCount: 33,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 1 274₴",
    variants: [
      { storage: "512 GB / All-Digital / White", price: 8499, oldPrice: 9773 }
    ],
    colors: [
      { name: "Robot White (Білий)", hex: "#f1f5f9", img: "img/microsoft-xbox-series-s-512gb-white.webp" }
    ],
    description: "Компактна ігрова консоль Microsoft Xbox Series S на 512 ГБ для сучасних цифрових ігор та підписки Game Pass із плавним геймплеєм до 120 FPS.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "Microsoft"],
      ["Модель", "Xbox Series S 512GB"],
      ["Накопичувач", "512 GB SSD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bezdrotoviy-geympad-sony-playstation-dualsense",
    category: "gaming",
    brand: "Sony",
    title: "Бездротовий геймпад Sony PlayStation DualSense",
    inStock: true,
    rating: "4.9",
    reviewsCount: 41,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 292₴",
    variants: [
      { storage: "Wireless / PS5 & PC", price: 1950, oldPrice: 2242 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/bezdrotoviy-geympad-sony-playstation-dualsense.webp" }
    ],
    description: "Оригінальний бездротовий геймпад Sony PlayStation DualSense з адаптивними тригерами, тактильною віддачею та вбудованим мікрофоном для PS5 і ПК.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "Sony"],
      ["Модель", "DualSense Wireless Controller"],
      ["Сумісність", "PlayStation 5, PC"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "poperednye-zamovlennya-grand-theft-auto-vi-gta-6-ps5",
    category: "gaming",
    brand: "Rockstar Games",
    title: "Попереднє замовлення Grand Theft Auto VI (GTA 6) PS5",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-31%",
    badgeBenefit: "ВИГОДА 751₴",
    variants: [
      { storage: "PlayStation 5 / Blu-ray Disc", price: 1699, oldPrice: 2450 }
    ],
    colors: [
      { name: "PS5 Edition", hex: "#2563eb", img: "img/poperednye-zamovlennya-grand-theft-auto-vi-gta-6-ps5.webp" }
    ],
    description: "Попереднє замовлення дискового видання очікуваного хіта Grand Theft Auto VI (GTA 6) для ігрової консолі PlayStation 5.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Платформа", "PlayStation 5"],
      ["Носій", "Blu-ray диск"],
      ["Жанр", "Action / Open World"],
      ["Гарантія", "Офіційне видання"]
    ]
  },
  {
    id: "poperednye-zamovlennya-grand-theft-auto-vi-gta-6-xbox-series-x",
    category: "gaming",
    brand: "Rockstar Games",
    title: "Попереднє замовлення Grand Theft Auto VI (GTA 6) Xbox Series X",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-31%",
    badgeBenefit: "ВИГОДА 751₴",
    variants: [
      { storage: "Xbox Series X / Disc", price: 1699, oldPrice: 2450 }
    ],
    colors: [
      { name: "Xbox Series X Edition", hex: "#16a34a", img: "img/poperednye-zamovlennya-grand-theft-auto-vi-gta-6-xbox-series-x.webp" }
    ],
    description: "Попереднє замовлення дискового видання Grand Theft Auto VI (GTA 6) для консолі Microsoft Xbox Series X.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Платформа", "Xbox Series X"],
      ["Носій", "Диск"],
      ["Жанр", "Action / Open World"],
      ["Гарантія", "Офіційне видання"]
    ]
  },
  {
    id: "zaryadka-dlya-dzhoystika-playstation-5-honcam",
    category: "gaming",
    brand: "Honcam",
    title: "Зарядка для джойстика PlayStation 5 Honcam",
    inStock: true,
    rating: "4.9",
    reviewsCount: 22,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 90₴",
    variants: [
      { storage: "Dual Charging Dock / PS5", price: 600, oldPrice: 690 }
    ],
    colors: [
      { name: "White / Black (Біло-чорний)", hex: "#f8fafc", img: "img/zaryadka-dlya-dzhoystika-playstation-5-honcam.webp" }
    ],
    description: "Зарядна док-станція Honcam для одночасного швидкого заряджання двох бездротових геймпадів PlayStation 5 DualSense зі світловою індикацією.",
    specsFull: [
      ["Категорія", "Геймінг"],
      ["Бренд", "Honcam"],
      ["Сумісність", "Sony PlayStation 5 DualSense"],
      ["Кількість слотів", "2 геймпади"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= Аксесуари =================
  {
    id: "sumka-ecoflow-delta-pro",
    category: "accessories",
    brand: "EcoFlow",
    title: "Сумка EcoFlow DELTA Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-6%",
    badgeBenefit: "ВИГОДА 200₴",
    variants: [
      { storage: "Для EcoFlow DELTA Pro", price: 2900, oldPrice: 3100 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/sumka-ecoflow-delta-pro.webp" }
    ],
    description: "Фірмова захисна сумка-чохол EcoFlow DELTA Pro з вирізами під колеса, ручку та роз'єми для зручного транспортування і захисту станції від пилу, подряпин та вологи.",
    specsFull: [
      ["Категорія", "Аксесуари"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA Pro"],
      ["Матеріал", "Зносостійка водовідштовхувальна тканина"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "sumka-chohol-dlya-stantsiyi-ecoflow-delta-2",
    category: "accessories",
    brand: "EcoFlow",
    title: "Сумка-чохол для станції EcoFlow DELTA 2",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-8%",
    badgeBenefit: "ВИГОДА 200₴",
    variants: [
      { storage: "Для EcoFlow DELTA 2", price: 2300, oldPrice: 2500 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/sumka-chohol-dlya-stantsiyi-ecoflow-delta-2.webp" }
    ],
    description: "Захисна сумка-чохол для зарядної станції EcoFlow DELTA 2 з легким доступом до портів, екрана та вентиляційних отворів для використання без зняття чохла.",
    specsFull: [
      ["Категорія", "Аксесуари"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA 2"],
      ["Матеріал", "Водовідштовхувальний поліестер"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "vodonepronikna-sumka-chohol-dlya-ecoflow-delta",
    category: "accessories",
    brand: "EcoFlow",
    title: "Водонепроникна сумка-чохол для EcoFlow DELTA",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-22%",
    badgeBenefit: "ВИГОДА 500₴",
    variants: [
      { storage: "Для EcoFlow DELTA", price: 1800, oldPrice: 2300 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/vodonepronikna-sumka-chohol-dlya-ecoflow-delta.webp" }
    ],
    description: "Водонепроникна сумка-чохол для зарядних станцій серії EcoFlow DELTA із посиленими ручками для перенесення та надійним захистом від дощу, бруду і механічних пошкоджень.",
    specsFull: [
      ["Категорія", "Аксесуари"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "Серія EcoFlow DELTA"],
      ["Особливості", "Водонепроникний корпус, ручки для перенесення"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "sumka-dlya-stantsiy-ecoflow-river",
    category: "accessories",
    brand: "EcoFlow",
    title: "Сумка для станцій EcoFlow RIVER",
    inStock: true,
    rating: "4.9",
    reviewsCount: 24,
    badgeDiscount: "-14%",
    badgeBenefit: "ВИГОДА 250₴",
    variants: [
      { storage: "Для серії EcoFlow RIVER", price: 1500, oldPrice: 1750 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#374151", img: "img/sumka-dlya-stantsiy-ecoflow-river.webp" }
    ],
    description: "Місткий рюкзак-сумка для зарядних станцій серії EcoFlow RIVER та аксесуарів із додатковими кишенями для кабелів, зарядок і гаджетів у поїздках.",
    specsFull: [
      ["Категорія", "Аксесуари"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "Серія EcoFlow RIVER"],
      ["Форм-фактор", "Сумка-рюкзак"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  // ================= Audio =================
  {
    id: "navushniki-apple-airpods-max-2-midnight",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple AirPods Max 2 Midnight",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 517₴",
    variants: [
      { storage: "Over-Ear / USB-C", price: 23450, oldPrice: 26967 }
    ],
    colors: [
      { name: "Midnight (Темна ніч)", hex: "#1e293b", img: "img/navushniki-apple-airpods-max-2-midnight.webp" }
    ],
    description: "Повнорозмірні бездротові навушники Apple AirPods Max 2 у кольорі Midnight з активним шумозаглушенням, просторовим аудіо та роз'ємом USB-C.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "AirPods Max 2"],
      ["Колір", "Midnight"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-apple-airpods-pro-with-magsafe-case-usb-c",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple AirPods Pro with MagSafe Case (USB-C)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 42,
    variants: [
      { storage: "MagSafe Case / USB-C", price: 14399 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/navushniki-apple-airpods-pro-with-magsafe-case-usb-c.webp" }
    ],
    description: "Бездротові TWS-навушники Apple AirPods Pro з зарядним кейсом MagSafe (USB-C), адаптивним шумозаглушенням та чипом Apple H2.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "AirPods Pro (USB-C)"],
      ["Кейс", "MagSafe Charging Case (USB-C)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-apple-airpods-pro-2-with-magsafe-case",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple AirPods Pro 2 with MagSafe Case",
    inStock: true,
    rating: "4.9",
    reviewsCount: 36,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 1 470₴",
    variants: [
      { storage: "MagSafe Case", price: 9800, oldPrice: 11270 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/navushniki-apple-airpods-pro-2-with-magsafe-case.webp" }
    ],
    description: "Внутрішньоканальні бездротові навушники Apple AirPods Pro 2 з кейсом MagSafe, режимом прозорості та активним шумозаглушенням.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "AirPods Pro 2"],
      ["Кейс", "MagSafe Charging Case"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-apple-airpods-4-with-active-noise-cancellation",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple AirPods 4 with Active Noise Cancellation",
    inStock: true,
    rating: "4.9",
    reviewsCount: 28,
    badgeDiscount: "-12%",
    badgeBenefit: "ВИГОДА 1 154₴",
    variants: [
      { storage: "ANC / USB-C / Wireless", price: 8230, oldPrice: 9384 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/navushniki-apple-airpods-4-with-active-noise-cancellation.webp" }
    ],
    description: "Вкладиші Apple AirPods 4 з активним шумозаглушенням (ANC), адаптивним аудіо, чипом H2 та кейсом із бездротовою зарядкою і динаміком.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "AirPods 4 ANC"],
      ["Особливості", "Active Noise Cancellation, USB-C"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-apple-airpods-4-pokolinnya",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple AirPods (4-те покоління)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 31,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 879₴",
    variants: [
      { storage: "4-те покоління / USB-C", price: 5860, oldPrice: 6739 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/navushniki-apple-airpods-4-pokolinnya.webp" }
    ],
    description: "Оновлені бездротові вкладиші Apple AirPods 4-го покоління на чипі H2 зі зручною посадкою, персоналізованим просторовим звуком і зарядкою USB-C.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "AirPods (4-те покоління)"],
      ["Роз'єм кейсу", "USB-C"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-apple-iphone-earpods-with-mic-3-5mm",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple iPhone EarPods with Mic 3.5 мм",
    inStock: true,
    rating: "4.9",
    reviewsCount: 47,
    badgeDiscount: "-6%",
    badgeBenefit: "ВИГОДА 60₴",
    variants: [
      { storage: "3.5 mm Jack", price: 870, oldPrice: 930 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/navushniki-apple-iphone-earpods-with-mic-3-5mm.webp" }
    ],
    description: "Класичні дротові навушники Apple EarPods зі стандартним аудіороз'ємом 3.5 мм, вбудованим мікрофоном і пультом керування гучністю та дзвінками.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "EarPods with Mic (3.5 мм)"],
      ["Інтерфейс", "3.5 мм mini-jack"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-apple-iphone-earpods-usb-c",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple iPhone EarPods USB-C",
    inStock: true,
    rating: "4.9",
    reviewsCount: 54,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 109₴",
    variants: [
      { storage: "USB-C", price: 730, oldPrice: 839 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/navushniki-apple-iphone-earpods-usb-c.webp" }
    ],
    description: "Оригінальні дротові навушники Apple EarPods з конектором USB-C для iPhone 15/16/17/18, iPad та Mac з чистим звуком і вбудованим мікрофоном.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "EarPods (USB-C)"],
      ["Інтерфейс", "USB-C"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "navushniki-apple-iphone-earpods-with-mic-lightning",
    category: "audio",
    brand: "Apple",
    title: "Навушники Apple iPhone EarPods with Mic Lightning",
    inStock: true,
    rating: "4.9",
    reviewsCount: 63,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 104₴",
    variants: [
      { storage: "Lightning", price: 699, oldPrice: 803 }
    ],
    colors: [
      { name: "White (Білий)", hex: "#f8fafc", img: "img/navushniki-apple-iphone-earpods-with-mic-lightning.webp" }
    ],
    description: "Дротові навушники Apple EarPods з роз'ємом Lightning, пультом керування відтворенням і якісним мікрофоном для iPhone.",
    specsFull: [
      ["Категорія", "Audio"],
      ["Бренд", "Apple"],
      ["Модель", "EarPods with Mic (Lightning)"],
      ["Інтерфейс", "Lightning"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= Сонячні панелі =================
  {
    id: "sonyachna-panel-ecoflow-400-vt",
    category: "solar",
    brand: "EcoFlow",
    title: "Сонячна панель EcoFlow 400 Вт",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-15%",
    badgeBenefit: "ВИГОДА 4 600₴",
    variants: [
      { storage: "400 Вт / Складана", price: 32400, oldPrice: 37000 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#27272a", img: "img/sonyachna-panel-ecoflow-400-vt.webp" }
    ],
    description: "Потужна складана портативна сонячна панель EcoFlow 400 Вт у чохлі-підставці для швидкого заряджання зарядних станцій у польових умовах, кемпінгу або вдома.",
    specsFull: [
      ["Категорія", "Сонячні панелі"],
      ["Бренд", "EcoFlow"],
      ["Потужність", "400 Вт"],
      ["Конструкція", "Портативна складана"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "sonyachna-panel-ecoflow-100-vt-solar-panel-gnuchka",
    category: "solar",
    brand: "EcoFlow",
    title: "Сонячна панель EcoFlow 100 Вт Solar Panel - гнучка",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-29%",
    badgeBenefit: "ВИГОДА 2 000₴",
    variants: [
      { storage: "100 Вт / Гнучка (Flexible)", price: 4800, oldPrice: 6800 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/sonyachna-panel-ecoflow-100-vt-solar-panel-gnuchka.webp" }
    ],
    description: "Легка та гнучка сонячна панель EcoFlow 100 Вт, яка зручно монтується на вигнуті поверхні фургонів, кемперів, човнів або дахів.",
    specsFull: [
      ["Категорія", "Сонячні панелі"],
      ["Бренд", "EcoFlow"],
      ["Потужність", "100 Вт"],
      ["Тип", "Гнучка (Flexible)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "sonyachna-panel-ecoflow-110-vt-solar-panel",
    category: "solar",
    brand: "EcoFlow",
    title: "Сонячна панель EcoFlow 110 Вт Solar Panel",
    inStock: true,
    rating: "4.9",
    reviewsCount: 22,
    badgeDiscount: "-19%",
    badgeBenefit: "ВИГОДА 1 850₴",
    variants: [
      { storage: "110 Вт / Складана", price: 7650, oldPrice: 9500 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#374151", img: "img/sonyachna-panel-ecoflow-110-vt-solar-panel.webp" }
    ],
    description: "Компактна портативна сонячна панель EcoFlow 110 Вт із захистом від вологи та пилу для автономного заряджання станцій серій RIVER і DELTA.",
    specsFull: [
      ["Категорія", "Сонячні панелі"],
      ["Бренд", "EcoFlow"],
      ["Потужність", "110 Вт"],
      ["Конструкція", "Портативна складана"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= Планшети =================
  {
    id: "planshet-apple-ipad-air-13-m4-wifi-128gb",
    category: "tablets",
    brand: "Apple",
    title: "Планшет Apple iPad Air 13\" (M4) WiFi 128GB (MH5Q4)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-8%",
    badgeBenefit: "ВИГОДА 4 601₴",
    variants: [
      { storage: "13\" / Wi-Fi / 128 GB", price: 51999, oldPrice: 56600 }
    ],
    colors: [
      { name: "Starlight (Сяюча зірка)", hex: "#e5dec9", img: "img/planshet-apple-ipad-air-13-m4-wifi-128gb.webp" }
    ],
    description: "Великий 13-дюймовий планшет Apple iPad Air на потужному чипі Apple M4 з дисплеєм Liquid Retina та 128 ГБ пам'яті — чудовий вибір для навчання, роботи, малювання та мультимедіа.",
    specsFull: [
      ["Категорія", "Планшети"],
      ["Бренд", "Apple"],
      ["Модель", "iPad Air 13\" (M4) MH5Q4"],
      ["Процесор", "Apple M4"],
      ["Пам'ять / Зв'язок", "128 GB / Wi-Fi"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "planshet-apple-ipad-air-11-m4-2026-wifi-128gb-space-gray",
    category: "tablets",
    brand: "Apple",
    title: "Планшет Apple iPad Air 11\" M4 2026 Wi-Fi 128GB Space Gray",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-12%",
    badgeBenefit: "ВИГОДА 5 601₴",
    variants: [
      { storage: "11\" / Wi-Fi / 128 GB", price: 39999, oldPrice: 45600 }
    ],
    colors: [
      { name: "Space Gray (Сірий космос)", hex: "#4b5563", img: "img/planshet-apple-ipad-air-11-m4-2026-wifi-128gb-space-gray.webp" }
    ],
    description: "Компактний та продуктивний 11-дюймовий планшет Apple iPad Air M4 (2026) у кольорі Space Gray з 128 ГБ вбудованої пам'яті та підтримкою Apple Pencil для конспектів, творчості й роботи.",
    specsFull: [
      ["Категорія", "Планшети"],
      ["Бренд", "Apple"],
      ["Модель", "iPad Air 11\" M4 (2026)"],
      ["Процесор", "Apple M4"],
      ["Пам'ять / Зв'язок", "128 GB / Wi-Fi"],
      ["Колір", "Space Gray"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "planshet-apple-ipad-11-a16-wifi-128gb",
    category: "tablets",
    brand: "Apple",
    title: "Планшет Apple iPad 11\" (A16) WiFi 128GB (MD4A4)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 23,
    badgeDiscount: "-9%",
    badgeBenefit: "ВИГОДА 2 301₴",
    variants: [
      { storage: "11\" / Wi-Fi / 128 GB", price: 24399, oldPrice: 26700 }
    ],
    colors: [
      { name: "Blue (Синій)", hex: "#3b82f6", img: "img/planshet-apple-ipad-11-a16-wifi-128gb.webp" }
    ],
    description: "Універсальний планшет Apple iPad 11\" на процесорі Apple A16 з яскравим дисплеєм 11\" Liquid Retina та 128 ГБ пам'яті для навчання, перегляду відео, читання та щоденних завдань.",
    specsFull: [
      ["Категорія", "Планшети"],
      ["Бренд", "Apple"],
      ["Модель", "iPad 11\" (A16) MD4A4"],
      ["Дисплей", "11\" Liquid Retina"],
      ["Процесор", "Apple A16"],
      ["Пам'ять / Зв'язок", "128 GB / Wi-Fi"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  // ================= Ігрові комп'ютери =================
  {
    id: "kompyuter-artline-gaming-pbg-pbgv01",
    category: "pcs",
    brand: "ARTLINE",
    title: "Комп'ютер ARTLINE Gaming PBG (PBGv01)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 12,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 14 257₴",
    variants: [
      { storage: "AMD Ryzen 5 7500F / Pro Gaming PC", price: 95050, oldPrice: 109307 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#111827", img: "img/kompyuter-artline-gaming-pbg-pbgv01.webp" }
    ],
    description: "Потужна ігрова станція ARTLINE Gaming PBG (PBGv01) на базі процесора AMD Ryzen 5 7500F із системою рідинного охолодження та панорамним корпусом для максимальної продуктивності в іграх і робочих проєктах.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "ARTLINE"],
      ["Модель", "Gaming PBG (PBGv01)"],
      ["Процесор", "AMD Ryzen 5 7500F"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-cobra-advanced-a75f-32-s10-56-19971",
    category: "pcs",
    brand: "COBRA",
    title: "Комп'ютер COBRA Advanced (A75F.32.S10.56.19971)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 22,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 11 130₴",
    variants: [
      { storage: "AMD Ryzen / 32 GB / 1 TB SSD", price: 74200, oldPrice: 85330 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#111827", img: "img/kompyuter-cobra-advanced-a75f-32-s10-56-19971.webp" }
    ],
    description: "Потужний ігровий системний блок COBRA Advanced (A75F.32.S10.56.19971) з 32 ГБ оперативної пам'яті та швидким SSD на 1 ТБ у добре вентильованому корпусі з RGB-підсвічуванням для сучасних ігор і важких завдань.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "COBRA"],
      ["Модель", "Advanced (A75F.32.S10.56.19971)"],
      ["Оперативна пам'ять", "32 ГБ"],
      ["Накопичувач", "1 ТБ SSD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-artline-gaming-x49-x49v18",
    category: "pcs",
    brand: "ARTLINE",
    title: "Комп'ютер ARTLINE Gaming X49 (X49v18)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 24,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 9 520₴",
    variants: [
      { storage: "AMD Ryzen 5 5600 / Gaming PC", price: 63470, oldPrice: 72990 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#1e293b", img: "img/kompyuter-artline-gaming-x49-x49v18.webp" }
    ],
    description: "Продуктивний ігровий системний блок ARTLINE Gaming X49 (X49v18) на базі процесора AMD Ryzen 5 5600 з прозорою бічною панеллю та яскравим RGB-підсвічуванням вентиляторів для сучасних ігор у високій якості.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "ARTLINE"],
      ["Модель", "Gaming X49 (X49v18)"],
      ["Процесор", "AMD Ryzen 5 5600"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-artline-gaming-x61-x61v21",
    category: "pcs",
    brand: "ARTLINE",
    title: "Комп'ютер ARTLINE Gaming X61 (X61v21)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 7 987₴",
    variants: [
      { storage: "AMD Ryzen 5 5500 / Gaming PC", price: 53250, oldPrice: 61237 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/kompyuter-artline-gaming-x61-x61v21.webp" }
    ],
    description: "Ігровий системний блок ARTLINE Gaming X61 (X61v21) на процесорі AMD Ryzen 5 5500 у ефектному панорамному корпусі зі скляними панелями та синхронізованим підсвічуванням.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "ARTLINE"],
      ["Модель", "Gaming X61 (X61v21)"],
      ["Процесор", "AMD Ryzen 5 5500"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-apple-mac-mini-m6-16-256gb",
    category: "pcs",
    brand: "Apple",
    title: "Комп'ютер Apple Mac Mini M6 16/256GB (MHQK4UA/A)",
    inStock: true,
    rating: "5.0",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 7 005₴",
    variants: [
      { storage: "Apple M6 / 16 GB / 256 GB SSD", price: 46700, oldPrice: 53705 }
    ],
    colors: [
      { name: "Silver (Сріблястий)", hex: "#cbd5e1", img: "img/kompyuter-apple-mac-mini-m6-16-256gb.webp" }
    ],
    description: "Компактний настільний комп'ютер Apple Mac Mini на чипі M6 з 16 ГБ об'єднаної пам'яті та швидким SSD на 256 ГБ — ідеальний вибір для роботи, розробки, монтажу та щоденних завдань у мінімалістичному алюмінієвому корпусі.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "Apple"],
      ["Модель", "Mac Mini M6 (MHQK4UA/A)"],
      ["Пам'ять / Накопичувач", "16 GB / 256 GB SSD"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-artline-gaming-x43-x43v45",
    category: "pcs",
    brand: "ARTLINE",
    title: "Комп'ютер ARTLINE Gaming X43 (X43v45)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 21,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 6 678₴",
    variants: [
      { storage: "AMD Ryzen 5 5500 / Gaming PC", price: 44520, oldPrice: 51198 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#1f2937", img: "img/kompyuter-artline-gaming-x43-x43v45.webp" }
    ],
    description: "Збалансований ігровий комп'ютер ARTLINE Gaming X43 (X43v45) з процесором AMD Ryzen 5 5500, ефективним повітряним потоком і стильним корпусом з RGB-підсвічуванням.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "ARTLINE"],
      ["Модель", "Gaming X43 (X43v45)"],
      ["Процесор", "AMD Ryzen 5 5500"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-artline-gaming-x43-x43v81",
    category: "pcs",
    brand: "ARTLINE",
    title: "Комп'ютер ARTLINE Gaming X43 (X43v81)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 4 623₴",
    variants: [
      { storage: "Gaming X43 / Entry Gaming PC", price: 30820, oldPrice: 35443 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#1e293b", img: "img/kompyuter-artline-gaming-x43-x43v81.webp" }
    ],
    description: "Доступний ігровий системний блок ARTLINE Gaming X43 (X43v81) у вентильованому корпусі з RGB-підсвічуванням для популярних онлайн-ігор, навчання та мультимедіа.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "ARTLINE"],
      ["Модель", "Gaming X43 (X43v81)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-artline-business-b43-v07",
    category: "pcs",
    brand: "ARTLINE",
    title: "Комп'ютер ARTLINE Business B43 v07",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 848₴",
    variants: [
      { storage: "Business / Office PC", price: 18990, oldPrice: 21838 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#27272a", img: "img/kompyuter-artline-business-b43-v07.webp" }
    ],
    description: "Надійний та тихий системний блок ARTLINE Business B43 v07 для офісної роботи, навчання, браузера, документів та щоденних робочих завдань у стриманому класичному корпусі.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "ARTLINE"],
      ["Модель", "Business B43 v07"],
      ["Призначення", "Для роботи та навчання"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "kompyuter-artline-business-b41-v07",
    category: "pcs",
    brand: "ARTLINE",
    title: "Комп'ютер ARTLINE Business B41 (B41v07)",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 2 002₴",
    variants: [
      { storage: "Business / Office PC", price: 13350, oldPrice: 15352 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#334155", img: "img/kompyuter-artline-business-b41-v07.webp" }
    ],
    description: "Компактний і практичний комп'ютер ARTLINE Business B41 (B41v07) для офісу, навчання, роботи з таблицями, документами та веб-сервісами за оптимальною ціною.",
    specsFull: [
      ["Категорія", "Ігрові комп'ютери"],
      ["Бренд", "ARTLINE"],
      ["Модель", "Business B41 (B41v07)"],
      ["Призначення", "Для роботи та навчання"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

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
  },
// ================= Додаткові батареї =================
  {
    id: "dodatkova-batareya-ecoflow-delta-pro-ultra",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея EcoFlow DELTA Pro Ultra",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-9%",
    badgeBenefit: "ВИГОДА 6 550₴",
    variants: [
      { storage: "Extra Battery / DELTA Pro Ultra", price: 65600, oldPrice: 72150 }
    ],
    colors: [
      { name: "Gray / Black (Сіро-чорний)", hex: "#4b5563", img: "img/dodatkova-batareya-ecoflow-delta-pro-ultra.webp" }
    ],
    description: "Додаткова батарея EcoFlow DELTA Pro Ultra для суттєвого збільшення ємності та тривалості резервного живлення станції DELTA Pro Ultra.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA Pro Ultra"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-ecoflow-delta-pro-3",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея EcoFlow DELTA Pro 3",
    inStock: true,
    rating: "4.9",
    reviewsCount: 12,
    badgeDiscount: "-10%",
    badgeBenefit: "ВИГОДА 4 800₴",
    variants: [
      { storage: "Extra Battery / DELTA Pro 3", price: 41300, oldPrice: 46100 }
    ],
    colors: [
      { name: "Gray / Black (Сіро-чорний)", hex: "#374151", img: "img/dodatkova-batareya-ecoflow-delta-pro-3.webp" }
    ],
    description: "Додаткова батарея EcoFlow DELTA Pro 3 для розширення запасу енергії зарядної станції DELTA Pro 3 під час тривалих відключень або високих навантажень.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA Pro 3"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "bluetti-b300k",
    category: "batteries",
    brand: "BLUETTI",
    title: "BLUETTI B300K",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-6%",
    badgeBenefit: "ВИГОДА 1 570₴",
    variants: [
      { storage: "Expansion Battery / B300K", price: 24830, oldPrice: 26400 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#27272a", img: "img/bluetti-b300k.webp" }
    ],
    description: "Додатковий акумуляторний модуль BLUETTI B300K для збільшення автономності сумісних зарядних станцій BLUETTI.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "BLUETTI"],
      ["Модель", "B300K"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-ecoflow-delta-pro",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея EcoFlow DELTA Pro",
    inStock: true,
    rating: "4.9",
    reviewsCount: 18,
    badgeDiscount: "-13%",
    badgeBenefit: "ВИГОДА 3 600₴",
    variants: [
      { storage: "Extra Battery / DELTA Pro", price: 24200, oldPrice: 27800 }
    ],
    colors: [
      { name: "Dark Gray / Black (Темно-сірий)", hex: "#1f2937", img: "img/dodatkova-batareya-ecoflow-delta-pro.webp" }
    ],
    description: "Додаткова батарея EcoFlow DELTA Pro дозволяє подвоїти запас енергії станції DELTA Pro для тривалого живлення побутових приладів і техніки.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA Pro"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-anker-760-expansion-battery",
    category: "batteries",
    brand: "Anker",
    title: "Додаткова батарея Anker 760 Expansion Battery",
    inStock: true,
    rating: "4.9",
    reviewsCount: 11,
    badgeDiscount: "-8%",
    badgeBenefit: "ВИГОДА 1 800₴",
    variants: [
      { storage: "760 Expansion Battery", price: 21400, oldPrice: 23200 }
    ],
    colors: [
      { name: "Dark Gray (Темно-сірий)", hex: "#1e293b", img: "img/dodatkova-batareya-anker-760-expansion-battery.webp" }
    ],
    description: "Додаткова батарея Anker 760 Expansion Battery з комірками LiFePO4 для нарощування ємності зарядної станції Anker та стабільного резервного живлення.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "Anker"],
      ["Модель", "760 Expansion Battery"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-ecoflow-delta-2-max",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея EcoFlow DELTA 2 Max",
    inStock: true,
    rating: "4.9",
    reviewsCount: 13,
    variants: [
      { storage: "Extra Battery / DELTA 2 Max", price: 20700 }
    ],
    colors: [
      { name: "Black / Silver (Чорно-сріблястий)", hex: "#334155", img: "img/dodatkova-batareya-ecoflow-delta-2-max.webp" }
    ],
    description: "Додаткова батарея EcoFlow DELTA 2 Max для розширення ємності зарядної станції та подовження часу автономної роботи пристроїв.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA 2 Max"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-ecoflow-delta-3-max-plus",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея EcoFlow DELTA 3 Max Plus",
    inStock: true,
    rating: "4.9",
    reviewsCount: 10,
    badgeDiscount: "-8%",
    badgeBenefit: "ВИГОДА 1 500₴",
    variants: [
      { storage: "Extra Battery / DELTA 3 Max Plus", price: 17500, oldPrice: 19000 }
    ],
    colors: [
      { name: "Gray / Black (Сіро-чорний)", hex: "#4b5563", img: "img/dodatkova-batareya-ecoflow-delta-3-max-plus.webp" }
    ],
    description: "Додаткова батарея EcoFlow DELTA 3 Max Plus для збільшення загального запасу енергії станції DELTA 3 Max Plus.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA 3 Max Plus"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-dlya-zaryadnoyi-stantsiyi-ecoflow",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея для зарядної станції EcoFlow",
    inStock: true,
    rating: "4.9",
    reviewsCount: 14,
    badgeDiscount: "-28%",
    badgeBenefit: "ВИГОДА 6 907₴",
    variants: [
      { storage: "Extra Battery / EcoFlow", price: 17400, oldPrice: 24307 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#1f2937", img: "img/dodatkova-batareya-dlya-zaryadnoyi-stantsiyi-ecoflow.webp" }
    ],
    description: "Додаткова батарея для зарядної станції EcoFlow для подовження автономної роботи та збільшення доступного запасу енергії.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "Зарядні станції EcoFlow"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-bluetti-b230",
    category: "batteries",
    brand: "BLUETTI",
    title: "Додаткова батарея BLUETTI B230",
    inStock: true,
    rating: "4.9",
    reviewsCount: 16,
    badgeDiscount: "-6%",
    badgeBenefit: "ВИГОДА 1 100₴",
    variants: [
      { storage: "2048 Wh / B230", price: 17400, oldPrice: 18500 }
    ],
    colors: [
      { name: "Black / Gray (Чорно-сірий)", hex: "#27272a", img: "img/dodatkova-batareya-bluetti-b230.webp" }
    ],
    description: "Додаткова батарея BLUETTI B230 на базі LiFePO4 з виходами USB-C, USB-A та 12V DC для розширення ємності станцій або автономного живлення гаджетів.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "BLUETTI"],
      ["Модель", "B230"],
      ["Тип акумулятора", "LiFePO4"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-ecoflow-delta-3",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея EcoFlow DELTA 3",
    inStock: true,
    rating: "4.9",
    reviewsCount: 19,
    badgeDiscount: "-11%",
    badgeBenefit: "ВИГОДА 1 900₴",
    variants: [
      { storage: "1024 Wh / DELTA 3", price: 15300, oldPrice: 17200 }
    ],
    colors: [
      { name: "Gray / Black (Сіро-чорний)", hex: "#4b5563", img: "img/dodatkova-batareya-ecoflow-delta-3.webp" }
    ],
    description: "Додаткова батарея EcoFlow DELTA 3 для розширення ємності зарядної станції DELTA 3 та збільшення часу резервного живлення.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Сумісність", "EcoFlow DELTA 3"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "dodatkova-batareya-ecoflow-river-3-eb-300",
    category: "batteries",
    brand: "EcoFlow",
    title: "Додаткова батарея EcoFlow RIVER 3 EB 300",
    inStock: true,
    rating: "4.9",
    reviewsCount: 15,
    badgeDiscount: "-24%",
    badgeBenefit: "ВИГОДА 1 700₴",
    variants: [
      { storage: "EB 300 / RIVER 3", price: 8300, oldPrice: 10000 }
    ],
    colors: [
      { name: "Black (Чорний)", hex: "#18181b", img: "img/dodatkova-batareya-ecoflow-river-3-eb-300.webp" }
    ],
    description: "Компактна додаткова батарея EcoFlow RIVER 3 EB 300 для збільшення автономності станції серії RIVER 3.",
    specsFull: [
      ["Категорія", "Додаткові батареї"],
      ["Бренд", "EcoFlow"],
      ["Модель", "RIVER 3 EB 300"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  }
];