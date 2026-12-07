function makePhoneSVG(hex1, hex2, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${hex1}"/>
        <stop offset="100%" stop-color="${hex2}"/>
      </linearGradient>
    </defs>
    <rect x="102" y="24" width="116" height="272" rx="24" fill="url(#g)" stroke="#1e293b" stroke-width="4"/>
    <rect x="109" y="31" width="102" height="258" rx="19" fill="#0f172a" opacity="0.14"/>
    <rect x="114" y="38" width="44" height="46" rx="12" fill="#0f172a" opacity="0.35"/>
    <circle cx="127" cy="51" r="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
    <circle cx="127" cy="71" r="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
    <circle cx="145" cy="61" r="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="160" y="182" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" opacity="0.92">${label}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const PRODUCTS = [
  // ================= iPhone 18 серія =================
  {
    id: "iphone-18-pro-max",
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
      { name: "Deep Blue (Глибокий синій)", hex: "#1d3b66", img: makePhoneSVG("#2563eb", "#1e3a8a", "18 Pro Max") },
      { name: "Titanium Silver (Сріблястий)", hex: "#cbd5e1", img: makePhoneSVG("#cbd5e1", "#64748b", "18 Pro Max") },
      { name: "Graphite Black (Графітовий)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "18 Pro Max") },
      { name: "Desert Bronze (Бронзовий)", hex: "#b47b56", img: makePhoneSVG("#c2855a", "#7c4a2d", "18 Pro Max") }
    ],
    description: "iPhone 18 Pro Max — топовий флагман Apple з 6,9-дюймовим LTPO OLED-дисплеєм 120 Гц, процесором Apple A20 Pro, 12 ГБ оперативної пам'яті та системою камер 48 МП з покращеним перископ-зумом.",
    specsFull: [
      ["Дисплей", "6,9\" Super Retina XDR OLED, 2868×1320, 120 Гц"],
      ["Процесор", "Apple A20 Pro (2 нм)"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Основна камера", "Потрійна 48 МП + 48 МП + 48 МП"],
      ["Фронтальна камера", "24 МП TrueDepth"],
      ["Акумулятор", "5200 мА·год, MagSafe / Qi2"],
      ["Операційна система", "iOS 27"],
      ["Підтримка 5G / eSIM", "Так"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-18-pro",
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
      { name: "Deep Blue (Глибокий синій)", hex: "#1d3b66", img: makePhoneSVG("#2563eb", "#1e3a8a", "18 Pro") },
      { name: "Titanium Silver (Сріблястий)", hex: "#cbd5e1", img: makePhoneSVG("#cbd5e1", "#64748b", "18 Pro") },
      { name: "Graphite Black (Графітовий)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "18 Pro") }
    ],
    description: "iPhone 18 Pro поєднує компактний корпус 6,3 дюйма, титанову рамку, процесор Apple A20 Pro та професійну камеру 48 МП.",
    specsFull: [
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A20 Pro"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Основна камера", "Потрійна 48 МП"],
      ["Фронтальна камера", "24 МП"],
      ["Операційна система", "iOS 27"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-18",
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
      { name: "Ultramarine Blue (Синій)", hex: "#2563eb", img: makePhoneSVG("#3b82f6", "#1d4ed8", "iPhone 18") },
      { name: "Midnight Black (Чорний)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "iPhone 18") },
      { name: "Starlight White (Білий)", hex: "#e2e8f0", img: makePhoneSVG("#e2e8f0", "#94a3b8", "iPhone 18") },
      { name: "Teal (Бірюзовий)", hex: "#0d9488", img: makePhoneSVG("#14b8a6", "#0f766e", "iPhone 18") }
    ],
    description: "Базовий iPhone 18 нового покоління з плавним OLED-екраном 120 Гц, процесором Apple A20 та підтримкою Apple Intelligence.",
    specsFull: [
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A20"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "Подвійна 48 МП + 12 МП"],
      ["Фронтальна камера", "18 МП"],
      ["Операційна система", "iOS 27"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 17 серія =================
  {
    id: "iphone-17-pro-max",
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
      { name: "Deep Blue (Глибокий синій)", hex: "#233d5c", img: makePhoneSVG("#2b5885", "#162942", "17 Pro Max") },
      { name: "Silver (Сріблястий)", hex: "#d4d7dc", img: makePhoneSVG("#e2e8f0", "#94a3b8", "17 Pro Max") },
      { name: "Cosmic Orange (Помаранчевий)", hex: "#d6723b", img: makePhoneSVG("#ea580c", "#9a3412", "17 Pro Max") }
    ],
    description: "iPhone 17 Pro Max — флагманський смартфон від Apple, оснащений 6,9-дюймовим дисплеєм Super Retina XDR OLED з роздільною здатністю 2868 × 1320 пікселів та частотою оновлення 120 Гц. Працює на процесорі Apple A19 Pro з 12 ГБ оперативної пам'яті. Має потрійну 48 МП основну камеру та 18 МП фронтальну камеру.",
    specsFull: [
      ["Дисплей", "6,9\" Super Retina XDR OLED, 2868×1320, 120 Гц"],
      ["Процесор", "Apple A19 Pro"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Основна камера", "Потрійна 48 МП"],
      ["Фронтальна камера", "18 МП"],
      ["Операційна система", "iOS 26"],
      ["Підтримка 5G", "Так"],
      ["Вага", "233 г"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-17-pro",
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
      { name: "Deep Blue (Глибокий синій)", hex: "#233d5c", img: makePhoneSVG("#2b5885", "#162942", "17 Pro") },
      { name: "Silver (Сріблястий)", hex: "#d4d7dc", img: makePhoneSVG("#e2e8f0", "#94a3b8", "17 Pro") },
      { name: "Cosmic Orange (Помаранчевий)", hex: "#d6723b", img: makePhoneSVG("#ea580c", "#9a3412", "17 Pro") }
    ],
    description: "Компактний флагман iPhone 17 Pro з 6,3-дюймовим дисплеєм ProMotion 120 Гц, процесором Apple A19 Pro та 12 ГБ ОЗП.",
    specsFull: [
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A19 Pro"],
      ["Оперативна пам'ять", "12 ГБ"],
      ["Основна камера", "Потрійна 48 МП"],
      ["Фронтальна камера", "18 МП"],
      ["Операційна система", "iOS 26"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-17-air",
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
      { name: "Sky Blue (Небесно-блакитний)", hex: "#38bdf8", img: makePhoneSVG("#38bdf8", "#0284c7", "17 Air") },
      { name: "Space Black (Космічний чорний)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "17 Air") },
      { name: "Cloud White (Білий)", hex: "#f1f5f9", img: makePhoneSVG("#e2e8f0", "#94a3b8", "17 Air") }
    ],
    description: "Ультратонкий iPhone 17 Air товщиною 5,5 мм з 6,6-дюймовим OLED-екраном 120 Гц та процесором Apple A19.",
    specsFull: [
      ["Дисплей", "6,6\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A19"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "48 МП Fusion"],
      ["Фронтальна камера", "18 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-17",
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
      { name: "Mist Blue (Туманно-синій)", hex: "#3b82f6", img: makePhoneSVG("#60a5fa", "#2563eb", "iPhone 17") },
      { name: "Black (Чорний)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "iPhone 17") },
      { name: "Sage Green (Шавлієвий)", hex: "#4d7c6f", img: makePhoneSVG("#6ee7b7", "#047857", "iPhone 17") },
      { name: "Lavender (Лавандовий)", hex: "#a78bfa", img: makePhoneSVG("#c4b5fd", "#7c3aed", "iPhone 17") }
    ],
    description: "iPhone 17 отримав 6,3-дюймовий дисплей ProMotion 120 Гц, процесор Apple A19 та покращену фронтальну камеру 18 МП.",
    specsFull: [
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A19"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "Подвійна 48 МП + 12 МП"],
      ["Фронтальна камера", "18 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 16 серія =================
  {
    id: "iphone-16-pro-max",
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
      { name: "Desert Titanium (Пустельний титан)", hex: "#c2a385", img: makePhoneSVG("#d6bc9c", "#8c6d51", "16 Pro Max") },
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: makePhoneSVG("#9ca3af", "#4b5563", "16 Pro Max") },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: makePhoneSVG("#374151", "#111827", "16 Pro Max") },
      { name: "White Titanium (Білий титан)", hex: "#e5e7eb", img: makePhoneSVG("#f3f4f6", "#9ca3af", "16 Pro Max") }
    ],
    description: "iPhone 16 Pro Max з титановим корпусом Grade 5, 6,9-дюймовим екраном 120 Гц, кнопкою Camera Control та процесором Apple A18 Pro.",
    specsFull: [
      ["Дисплей", "6,9\" Super Retina XDR OLED, 2868×1320, 120 Гц"],
      ["Процесор", "Apple A18 Pro"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "48 МП + 48 МП + 12 МП (5x зум)"],
      ["Фронтальна камера", "12 МП"],
      ["Акумулятор", "4685 мА·год"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-16-pro",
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
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: makePhoneSVG("#9ca3af", "#4b5563", "16 Pro") },
      { name: "Desert Titanium (Пустельний титан)", hex: "#c2a385", img: makePhoneSVG("#d6bc9c", "#8c6d51", "16 Pro") },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: makePhoneSVG("#374151", "#111827", "16 Pro") },
      { name: "White Titanium (Білий титан)", hex: "#e5e7eb", img: makePhoneSVG("#f3f4f6", "#9ca3af", "16 Pro") }
    ],
    description: "iPhone 16 Pro оснащений 6,3-дюймовим екраном 120 Гц, процесором A18 Pro та 5-кратним оптичним зумом тетрапризми.",
    specsFull: [
      ["Дисплей", "6,3\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A18 Pro"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "48 МП + 48 МП + 12 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-16",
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
      { name: "Ultramarine (Ультрамарин)", hex: "#3b5bdb", img: makePhoneSVG("#4c6ef5", "#364fc7", "iPhone 16") },
      { name: "Black (Чорний)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "iPhone 16") },
      { name: "Teal (Бірюзовий)", hex: "#0ca678", img: makePhoneSVG("#20c997", "#087f5b", "iPhone 16") },
      { name: "Pink (Рожевий)", hex: "#f06595", img: makePhoneSVG("#f783ac", "#c2255c", "iPhone 16") },
      { name: "White (Білий)", hex: "#e9ecef", img: makePhoneSVG("#f1f3f5", "#adb5bd", "iPhone 16") }
    ],
    description: "iPhone 16 з чипом Apple A18, кнопкою дії Action Button, кнопкою Camera Control та підтримкою просторового відео.",
    specsFull: [
      ["Дисплей", "6,1\" Super Retina XDR OLED, 60 Гц"],
      ["Процесор", "Apple A18"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "48 МП Fusion + 12 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 15 серія =================
  {
    id: "iphone-15-pro-max",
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
      { name: "Blue Titanium (Синій титан)", hex: "#2f4159", img: makePhoneSVG("#3b5270", "#1e293b", "15 Pro Max") },
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: makePhoneSVG("#9ca3af", "#4b5563", "15 Pro Max") },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: makePhoneSVG("#374151", "#111827", "15 Pro Max") },
      { name: "White Titanium (Білий титан)", hex: "#e5e7eb", img: makePhoneSVG("#f3f4f6", "#9ca3af", "15 Pro Max") }
    ],
    description: "iPhone 15 Pro Max у титановому корпусі з процесором A17 Pro, роз'ємом USB-C (USB 3) та 5x телефото-камерою.",
    specsFull: [
      ["Дисплей", "6,7\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A17 Pro"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "48 МП + 12 МП + 12 МП (5x зум)"],
      ["Роз'єм", "USB-C"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-15-pro",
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
      { name: "Blue Titanium (Синій титан)", hex: "#2f4159", img: makePhoneSVG("#3b5270", "#1e293b", "15 Pro") },
      { name: "Natural Titanium (Натуральний титан)", hex: "#9ca3af", img: makePhoneSVG("#9ca3af", "#4b5563", "15 Pro") },
      { name: "Black Titanium (Чорний титан)", hex: "#1f2937", img: makePhoneSVG("#374151", "#111827", "15 Pro") }
    ],
    description: "Легкий титановий iPhone 15 Pro з екраном 6,1\" 120 Гц, кнопкою Action Button та чипом A17 Pro.",
    specsFull: [
      ["Дисплей", "6,1\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A17 Pro"],
      ["Оперативна пам'ять", "8 ГБ"],
      ["Основна камера", "48 МП + 12 МП + 12 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-15",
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
      { name: "Blue (Блакитний)", hex: "#93c5fd", img: makePhoneSVG("#93c5fd", "#3b82f6", "iPhone 15") },
      { name: "Black (Чорний)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "iPhone 15") },
      { name: "Pink (Рожевий)", hex: "#f9a8d4", img: makePhoneSVG("#f9a8d4", "#ec4899", "iPhone 15") },
      { name: "Green (Зелений)", hex: "#86efac", img: makePhoneSVG("#86efac", "#22c55e", "iPhone 15") }
    ],
    description: "iPhone 15 з вирізом Dynamic Island, основною камерою 48 МП, процесором A16 Bionic та портом USB-C.",
    specsFull: [
      ["Дисплей", "6,1\" Super Retina XDR OLED, Dynamic Island"],
      ["Процесор", "Apple A16 Bionic"],
      ["Оперативна пам'ять", "6 ГБ"],
      ["Основна камера", "48 МП + 12 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 14 серія =================
  {
    id: "iphone-14-pro-max",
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
      { name: "Deep Purple (Темно-фіолетовий)", hex: "#4c3b5c", img: makePhoneSVG("#5b4670", "#2e1f3d", "14 Pro Max") },
      { name: "Space Black (Космічний чорний)", hex: "#1f2937", img: makePhoneSVG("#374151", "#111827", "14 Pro Max") },
      { name: "Silver (Сріблястий)", hex: "#e5e7eb", img: makePhoneSVG("#e5e7eb", "#9ca3af", "14 Pro Max") },
      { name: "Gold (Золотий)", hex: "#e6cfa3", img: makePhoneSVG("#ebd5ab", "#b5955c", "14 Pro Max") }
    ],
    description: "iPhone 14 Pro Max з 6,7-дюймовим екраном Always-On 120 Гц, інтерактивним островом Dynamic Island та камерою 48 МП.",
    specsFull: [
      ["Дисплей", "6,7\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A16 Bionic"],
      ["Оперативна пам'ять", "6 ГБ"],
      ["Основна камера", "48 МП + 12 МП + 12 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-14",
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
      { name: "Blue (Синій)", hex: "#60a5fa", img: makePhoneSVG("#60a5fa", "#2563eb", "iPhone 14") },
      { name: "Midnight (Темна ніч)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "iPhone 14") },
      { name: "Starlight (Сяюча зірка)", hex: "#f1f5f9", img: makePhoneSVG("#f1f5f9", "#94a3b8", "iPhone 14") },
      { name: "Purple (Фіолетовий)", hex: "#c084fc", img: makePhoneSVG("#c084fc", "#7e22ce", "iPhone 14") }
    ],
    description: "Надійний iPhone 14 з 6,1-дюймовим OLED-дисплеєм, режимом стабілізації Action Mode та процесором A15 Bionic (5-ядерний GPU).",
    specsFull: [
      ["Дисплей", "6,1\" Super Retina XDR OLED"],
      ["Процесор", "Apple A15 Bionic"],
      ["Оперативна пам'ять", "6 ГБ"],
      ["Основна камера", "12 МП + 12 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },

  // ================= iPhone 13 серія =================
  {
    id: "iphone-13-pro-max",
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
      { name: "Sierra Blue (Небесно-блакитний)", hex: "#7aa2c4", img: makePhoneSVG("#8bb4d6", "#4b7496", "13 Pro Max") },
      { name: "Graphite (Графітовий)", hex: "#374151", img: makePhoneSVG("#4b5563", "#1f2937", "13 Pro Max") },
      { name: "Alpine Green (Альпійський зелений)", hex: "#3f5e4b", img: makePhoneSVG("#4e735c", "#294032", "13 Pro Max") },
      { name: "Silver (Сріблястий)", hex: "#e5e7eb", img: makePhoneSVG("#e5e7eb", "#9ca3af", "13 Pro Max") }
    ],
    description: "iPhone 13 Pro Max з екраном ProMotion 120 Гц, рекордною автономністю у своїй лінійці та сталевою рамкою корпусу.",
    specsFull: [
      ["Дисплей", "6,7\" Super Retina XDR OLED, 120 Гц"],
      ["Процесор", "Apple A15 Bionic"],
      ["Оперативна пам'ять", "6 ГБ"],
      ["Основна камера", "12 МП + 12 МП + 12 МП (3x зум)"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  },
  {
    id: "iphone-13",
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
      { name: "Blue (Синій)", hex: "#2563eb", img: makePhoneSVG("#3b82f6", "#1d4ed8", "iPhone 13") },
      { name: "Midnight (Темна ніч)", hex: "#1e293b", img: makePhoneSVG("#334155", "#0f172a", "iPhone 13") },
      { name: "Starlight (Сяюча зірка)", hex: "#f1f5f9", img: makePhoneSVG("#f1f5f9", "#94a3b8", "iPhone 13") },
      { name: "Green (Зелений)", hex: "#2f523a", img: makePhoneSVG("#3f6b4d", "#1e3626", "iPhone 13") }
    ],
    description: "Найпопулярніший базовий смартфон Apple з 6,1-дюймовим OLED-екраном, діагональною подвійною камерою та процесором Apple A15 Bionic.",
    specsFull: [
      ["Дисплей", "6,1\" Super Retina XDR OLED"],
      ["Процесор", "Apple A15 Bionic"],
      ["Оперативна пам'ять", "4 ГБ"],
      ["Основна камера", "12 МП + 12 МП"],
      ["Гарантія", "12 місяців від виробника"]
    ]
  }
];