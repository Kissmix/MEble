export type Room = "Гостиная" | "Столовая" | "Спальня" | "Свет и акценты";

export interface Product {
  id: string;
  name: string;
  short: string;
  fullName: string;
  price: number;
  oldPrice?: number;
  badge?: { label: string; tone: "accent" | "dark" | "outline" | "moss" };
  rooms: Room[];
  materials: string;
  description: string;
  designerNote: string;
  dims: { w: number; d: number; h: number; seatH?: number; weight: number };
  images: string[];
  finishes: string[];
  swatch: string;
  type: "sofa" | "chair" | "table" | "coffee" | "bed" | "lamp" | "console" | "pouf";
  rating?: string;
}

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const HERO_IMAGE = "/images/hero.jpg";
export const HERO_ALT = u("photo-1600210492486-724fe5c67fb0", 2000);

export const PRODUCTS: Product[] = [
  {
    id: "nova",
    name: "NÓVA",
    short: "Модульный диван",
    fullName: "Модульный диван NÓVA",
    price: 285000,
    badge: { label: "Бестселлер", tone: "accent" },
    rooms: ["Гостиная"],
    materials: "Молочный букле · массив ясеня",
    description:
      "Флагман ателье. Глубокая посадка 68 см, подушки из гусиного пуха и HR-пены, чехлы на молниях. Модули соединяются латунными коннекторами — диван растёт вместе с домом.",
    designerNote:
      "«Мы рисовали NÓVA как архитектуру: цоколь, тело, карниз. Ни одной случайной линии — только тишина пропорций». — Марко Велли, арт-директор",
    dims: { w: 3100, d: 1100, h: 740, seatH: 410, weight: 118 },
    images: [
      "/images/nova.jpg",
      u("photo-1555041469-a586c61ea9bc"),
      u("photo-1616486338812-3dadae4b4ace"),
    ],
    finishes: ["Молочный букле", "Терракотовый бархат", "Бельгийский лён", "Коньячная кожа"],
    swatch: "#E9E1D1",
    type: "sofa",
  },
  {
    id: "kura",
    name: "KURA",
    short: "Кресло-скульптура",
    fullName: "Кресло-скульптура KURA",
    price: 118000,
    badge: { label: "Лимитировано · 99 шт", tone: "dark" },
    rooms: ["Гостиная", "Спальня"],
    materials: "Формованный дуб · коньячная кожа",
    description:
      "Кресло, выточенное как галька. Спинка из гнутого дуба обнимает плечи, сиденье из анилиновой кожи со временем покрывается благородной патиной.",
    designerNote:
      "«KURA — это жест. Одна непрерывная линия от подлокотника к спинке. Мы шлифовали прототип 48 часов». — Алина Соколова",
    dims: { w: 820, d: 860, h: 760, seatH: 400, weight: 24 },
    images: [
      "/images/kura.jpg",
      u("photo-1592078615290-033ee584e267"),
      u("photo-1586023492125-27b2c045efd7"),
    ],
    finishes: ["Коньячная кожа", "Молочный букле", "Орех / мох"],
    swatch: "#7A4A2B",
    type: "chair",
  },
  {
    id: "monolith",
    name: "MONOLITH",
    short: "Обеденный стол",
    fullName: "Обеденный стол MONOLITH",
    price: 340000,
    badge: { label: "Под заказ · 6 недель", tone: "outline" },
    rooms: ["Столовая"],
    materials: "Римский травертин · открытые поры",
    description:
      "Два с половиной метра цельного травертина из Тиволи. Каждая столешница — с картой прожилок и номером блока в карьере. Выдерживает 240 кг и три поколения застолий.",
    designerNote:
      "«Камень нельзя торопить. Мы ждём нужный блок месяцами — зато стол получается монументом». — мастерская KÓRA",
    dims: { w: 2400, d: 1050, h: 750, weight: 186 },
    images: [
      "/images/monolith.jpg",
      u("photo-1533090481720-856c6e3c1fdc"),
      u("photo-1600607687939-ce8a6c25118c"),
    ],
    finishes: ["Травертин классико", "Травертин ноче", "Травертин с эпоксидной заливкой"],
    swatch: "#D8CFC0",
    type: "table",
  },
  {
    id: "sol",
    name: "SÓL",
    short: "Журнальный столик",
    fullName: "Журнальный столик SÓL",
    price: 76000,
    badge: { label: "В наличии", tone: "moss" },
    rooms: ["Гостиная"],
    materials: "Копчёный дуб · дымчатое стекло",
    description:
      "Низкий столик-остров: массив копчёного дуба, столешница из дымчатого стекла 10 мм. Внутри — скрытая ниша для книг и пультов.",
    designerNote: "«SÓL — солнце гостиной. Всё вращается вокруг него: разговоры, кофе, дети».",
    dims: { w: 1200, d: 700, h: 340, weight: 32 },
    images: [
      "/images/sol.jpg",
      u("photo-1499933374294-4584851497cc"),
      u("photo-1532372320572-cda25653a26d"),
    ],
    finishes: ["Копчёный дуб", "Натуральный дуб", "Орех"],
    swatch: "#3A2E26",
    type: "coffee",
  },
  {
    id: "takt",
    name: "TÁKT",
    short: "Кровать-подиум",
    fullName: "Кровать-подиум TÁKT",
    price: 224000,
    rooms: ["Спальня"],
    materials: "Бельгийский лён-сырец · парящий каркас",
    description:
      "Парящий подиум на скрытом стальном каркасе с мягкой LED-подсветкой 2700K. Изголовье высотой 88 см обшито льном вручную, без единого видимого шва.",
    designerNote:
      "«Кровать должна исчезать. Остаётся только сон, лён и тёплый свет под подиумом». — студия FORMA",
    dims: { w: 2250, d: 2100, h: 880, seatH: 320, weight: 96 },
    images: [
      "/images/takt.jpg",
      u("photo-1505693416388-ac5ce068fe85"),
      u("photo-1616594039964-ae9021a400a0"),
    ],
    finishes: ["Лён-сырец", "Молочный букле", "Шалфейный лён"],
    swatch: "#CFC3AD",
    type: "bed",
  },
  {
    id: "lumen",
    name: "LÚMEN",
    short: "Торшер-арка",
    fullName: "Торшер-арка LÚMEN",
    price: 64000,
    badge: { label: "Новинка", tone: "dark" },
    rooms: ["Гостиная", "Спальня", "Свет и акценты"],
    materials: "Брашированная латунь · алебастр",
    description:
      "Арка высотой 178 см с плафоном из цельного испанского алебастра. Диммер на шнуре, тёплый свет 2200–3000K — от свечи до чтения.",
    designerNote: "«Свет LÚMEN — как закат, который можно оставить включённым».",
    dims: { w: 420, d: 420, h: 1780, weight: 18 },
    images: [
      "/images/lumen.jpg",
      u("photo-1507473885765-e6ed057f782c"),
      u("photo-1513506003901-1e6a229e2d15"),
    ],
    finishes: ["Латунь / алебастр", "Бронза / опал", "Никель / алебастр"],
    swatch: "#B08D4A",
    type: "lamp",
  },
  {
    id: "vera",
    name: "VÉRA",
    short: "Консоль",
    fullName: "Консоль VÉRA",
    price: 145000,
    rooms: ["Гостиная", "Спальня", "Столовая"],
    materials: "Рифлёный орех · чёрный сланец",
    description:
      "Консоль с фасадом из 42 реек массива ореха и столешницей из чёрного сланца. Бесшумные доводчики, внутри — отделение для винила.",
    designerNote: "«Ритм реек VÉRA мы считали как музыку: 42 такта тишины».",
    dims: { w: 1600, d: 400, h: 820, weight: 58 },
    images: [
      "/images/vera.jpg",
      u("photo-1595428774223-ef52624120d2"),
      u("photo-1618220179428-22790b461013"),
    ],
    finishes: ["Орех / сланец", "Дуб / травертин", "Эбонизированный дуб"],
    swatch: "#4A3226",
    type: "console",
  },
  {
    id: "pebble",
    name: "PÉBBLE",
    short: "Пуф-валун",
    fullName: "Пуф-валун PÉBBLE",
    price: 48000,
    badge: { label: "В наличии", tone: "moss" },
    rooms: ["Гостиная", "Спальня", "Свет и акценты"],
    materials: "Шерстяное букле · оттенок мха",
    description:
      "Пуф-валун из плотного шерстяного букле. Держит форму, приглашает присесть бочком. Идеальная пара к креслу KURA.",
    designerNote: "«Мы обнимали камни на берегу в Португалии — так родился PÉBBLE».",
    dims: { w: 680, d: 620, h: 410, seatH: 410, weight: 12 },
    images: [
      "/images/pebble.jpg",
      u("photo-1598300042247-d088f8ab3a91"),
      u("photo-1567538096630-e0c55bd6374c"),
    ],
    finishes: ["Мох", "Молоко", "Терракота", "Графит"],
    swatch: "#6B7261",
    type: "pouf",
  },
];

export const FABRICS = [
  {
    id: "boucle",
    name: "Молочный букле",
    delta: 0,
    weeks: 4,
    color: "#E9E1D1",
    texture: "/images/nova.jpg",
    desc: "Шерсть 72% · ручной твид Милана",
  },
  {
    id: "velvet",
    name: "Терракотовый бархат",
    delta: 24000,
    weeks: 5,
    color: "#9C4A2F",
    texture: "/images/kura.jpg",
    desc: "Хлопковый бархат · Martindale 80 000",
  },
  {
    id: "linen",
    name: "Бельгийский лён-сырец",
    delta: 12000,
    weeks: 4,
    color: "#CFC3AD",
    texture: "/images/takt.jpg",
    desc: "Лён 100% · ткачество Kortrijk",
  },
  {
    id: "leather",
    name: "Коньячная анилиновая кожа",
    delta: 68000,
    weeks: 6,
    color: "#7A4A2B",
    texture: "/images/kura.jpg",
    desc: "Анилин 1,4 мм · Тоскана, патина со временем",
  },
];

export const BASES = [
  { id: "oak", name: "Копчёный дуб", delta: 0, weeks: 0, color: "#3A2E26", desc: "Масло-воск · брашировка" },
  { id: "travertine", name: "Римский травертин", delta: 35000, weeks: 1, color: "#D8CFC0", desc: "Блок Тиволи · хонинговка" },
  { id: "brass", name: "Брашированная латунь", delta: 28000, weeks: 1, color: "#B08D4A", desc: "Сатин · лак против патины" },
];

export const CONFIGS = [
  { id: "straight", name: "3-местный прямой", desc: "3100 × 1100 мм · 4 модуля", price: 285000, weeks: 0 },
  { id: "corner", name: "Модульный угловой", desc: "3400 × 2400 мм · 6 модулей + оттоманка", price: 390000, weeks: 2 },
];

export const SAMPLE_MATERIALS = [
  "Молочный букле",
  "Терракотовый бархат",
  "Бельгийский лён",
  "Коньячная кожа",
  "Копчёный дуб",
  "Римский травертин",
  "Брашированная латунь",
  "Орех рифлёный",
];

export const formatPrice = (v: number) =>
  new Intl.NumberFormat("ru-RU").format(v) + " ₽";
