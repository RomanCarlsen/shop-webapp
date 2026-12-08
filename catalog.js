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