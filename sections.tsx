import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BadgePercent, CalendarDays, Check, Coffee, Gift, MapPin, Plus } from "lucide-react";
import { PRODUCTS, SAMPLE_MATERIALS, formatPrice } from "../data/products";
import { useStore } from "../store";
import { SafeImage, SectionHeading } from "./primitives";

/* ---------- SHOP THE ROOM ---------- */
const SET_IDS = ["nova", "sol", "lumen", "pebble"];

export function ShopRoom() {
  const { productById, addToCart, setQuickViewId, setCartOpen, showToast } = useStore();
  const items = SET_IDS.map((id) => productById(id));
  const total = items.reduce((s, p) => s + p.price, 0);
  const discounted = Math.round(total * 0.9);

  const addSet = () => {
    items.forEach((p) => {
      addToCart(p.id, {
        bundle: "Сет «Гостиная Тишины» −10%",
        priceOverride: Math.round(p.price * 0.9),
        silent: true,
      });
    });
    showToast("Сет «Гостиная Тишины» — в корзине со скидкой 10%");
    setCartOpen(true);
  };

  return (
    <section id="sets" className="mx-auto max-w-[1500px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <SectionHeading
        index="03"
        eyebrow="Shop the Room · Кураторский сет"
        title={
          <>
            «Гостиная Тишины» — <em className="display-italic" style={{ color: "var(--accent)" }}>целиком</em>, со скидкой 10%
          </>
        }
        sub="Наш стилист уже собрал идеальное сочетание: четыре объекта, одна палитра, ноль сомнений. Покупая сетом, вы экономите 47 300 ₽."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-2xl border lg:col-span-7"
          style={{ borderColor: "var(--line)" }}
          data-cursor="Сет −10%"
        >
          <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[560px]">
            <SafeImage
              src="/images/hero.jpg"
              alt="Гостиная Тишины — готовый сет"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex -space-x-3">
                {items.map((p) => (
                  <button key={p.id} onClick={() => setQuickViewId(p.id)} className="h-14 w-14 overflow-hidden rounded-full border-2 border-white/80 shadow-lg transition hover:scale-110" title={p.fullName}>
                    <SafeImage src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <span className="font-mono flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur-xl" style={{ background: "var(--accent)" }}>
                <BadgePercent size={14} /> Выгода −10% · −47 300 ₽
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-2xl border p-6 sm:p-8 lg:col-span-5"
          style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] opacity-60">Состав сета · 4 предмета</p>
          <div className="mt-4 divide-y" style={{ borderColor: "var(--line)" }}>
            {items.map((p, i) => (
              <div key={p.id} className="flex items-center gap-4 py-3.5" style={{ borderColor: "var(--line)" }}>
                <span className="font-mono text-[11px] opacity-40">0{i + 1}</span>
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <SafeImage src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <button onClick={() => setQuickViewId(p.id)} className="truncate text-[14px] font-semibold hover:underline">
                    {p.fullName}
                  </button>
                  <p className="truncate text-[12px] opacity-55">{p.materials}</p>
                </div>
                <span className="font-mono text-[13px]">{formatPrice(p.price)}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border p-5" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
            <div className="flex items-center justify-between text-[13px] opacity-70">
              <span>Сумма по отдельности</span>
              <span className="font-mono line-through">{formatPrice(total)}</span>
            </div>
            <div className="mt-2 flex items-end justify-between">
              <span className="text-[14px] font-semibold">Цена сета −10%</span>
              <span className="font-mono text-[24px] font-medium" style={{ color: "var(--accent)" }}>{formatPrice(discounted)}</span>
            </div>
            <button
              onClick={addSet}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-[#F4F1EA] transition hover:opacity-90"
              style={{ background: "var(--ink)" }}
            >
              Добавить весь сет в корзину <ArrowRight size={15} />
            </button>
            <p className="font-mono mt-3 text-center text-[10px] uppercase tracking-[0.18em] opacity-50">
              + бесплатная доставка «Белые перчатки»
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- CRAFT (dark) ---------- */
const STEPS = [
  {
    n: "01",
    title: "Архитектура породы",
    text: "Отбираем 1 блок из 20: дуб — только комлевая часть, травертин — только Тиволи с открытыми порами. Каждую партию ведёт дендролог.",
    img: "/images/monolith.jpg",
    stat: "1 из 20",
    statLabel: "блоков проходит отбор",
  },
  {
    n: "02",
    title: "Ручная доводка",
    text: "48 часов шлифовки, масло-воск в три слоя, кожаная кромка, урезанная вручную. Ни одной детали из синтетического шпона.",
    img: "/images/craft.jpg",
    stat: "48 часов",
    statLabel: "ручной работы на объект",
  },
  {
    n: "03",
    title: "Пожизненный паспорт",
    text: "Гравируем индивидуальный номер, выдаём паспорт с картой материалов и именем мастера. 10 лет структурной гарантии — и сервис навсегда.",
    img: "/images/kura.jpg",
    stat: "10 лет",
    statLabel: "структурной гарантии",
  },
];

export function Craft() {
  return (
    <section id="craft" className="scroll-mt-20 py-16 lg:py-24" style={{ background: "#181614", color: "#EFECE6" }}>
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          dark
          index="04"
          eyebrow="Анатомия ремесла"
          title={
            <>
              Медленная мебель в <em className="display-italic" style={{ color: "#D08A63" }}>быстром</em> мире
            </>
          }
          sub="Три этапа, которые нельзя ускорить. Именно поэтому наши объекты живут десятилетиями — и только хорошеют."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.article
              key={s.n}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              data-cursor="Ремесло"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <SafeImage src={s.img} alt={s.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181614] via-transparent to-transparent" />
                <span className="font-display absolute left-5 top-3 text-[72px] font-light leading-none text-white/90">{s.n}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-[26px] font-medium">{s.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#B8B2A4]">{s.text}</p>
                <div className="mt-5 flex items-baseline gap-2 border-t border-white/10 pt-4">
                  <span className="font-display text-[32px] font-light" style={{ color: "#D08A63" }}>{s.stat}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8b857a]">{s.statLabel}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-mono mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[11px] uppercase tracking-[0.26em] text-[#8b857a]"
        >
          <span>0% синтетического шпона</span>
          <span className="h-1 w-1 rounded-full bg-[#D08A63]" />
          <span>FSC · OEKO-TEX · EPD</span>
          <span className="h-1 w-1 rounded-full bg-[#D08A63]" />
          <span>Реставрация навсегда</span>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- REVIEWS ---------- */
const REVIEWS = [
  {
    quote: "Диван NÓVA встал в пентхаус как несущая стена — только мягкая. Клиенты первым делом гладят букле, а потом уже смотрят вид на Москву-реку.",
    name: "Алина Соколова",
    role: "бюро FORMA · пентхаус 210 м²",
    object: "NÓVA + SÓL",
    initials: "АС",
  },
  {
    quote: "Стол MONOLITH — единственный предмет, который заказчики внесли в завещание. Шучу. Почти. Камень невероятный, карта прожилок — как живопись.",
    name: "Давид Арутюнян",
    role: "архитектор · дом в Жуковке 480 м²",
    object: "MONOLITH + KURA ×2",
    initials: "ДА",
  },
  {
    quote: "Торшеры LÚMEN мы ставим в каждый спальный проект. Алебастр даёт свет, который не умеют делать лампы за миллион. Тихий, телесный, вечерний.",
    name: "Марта Линдqvist",
    role: "студия Nord Quiet · Стокгольм",
    object: "LÚMEN ×4 + TÁKT",
    initials: "МЛ",
  },
];

export function Reviews() {
  return (
    <section className="mx-auto max-w-[1500px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <SectionHeading
        index="05"
        eyebrow="Говорят архитекторы"
        title={
          <>
            Не отзывы, а <em className="display-italic" style={{ color: "var(--accent)" }}>рецензии</em>
          </>
        }
        sub="Нас рекомендуют бюро, которые могли выбрать что угодно. Три цитаты из журнальных интервью — без единой правки."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <motion.figure
            key={r.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="flex flex-col rounded-2xl border p-7"
            style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}
          >
            <span className="font-display text-5xl leading-none" style={{ color: "var(--accent)" }}>“</span>
            <blockquote className="font-display -mt-2 flex-1 text-[20px] font-light leading-[1.4]">{r.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3.5 border-t pt-5" style={{ borderColor: "var(--line)" }}>
              <span className="font-display flex h-11 w-11 items-center justify-center rounded-full text-[15px]" style={{ background: "var(--ink)", color: "var(--bg)" }}>
                {r.initials}
              </span>
              <div className="flex-1">
                <p className="text-[14px] font-semibold">{r.name}</p>
                <p className="text-[12px] opacity-55">{r.role}</p>
              </div>
            </figcaption>
            <p className="font-mono mt-3 inline-flex w-fit rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.16em]" style={{ background: "var(--moss-soft)", color: "var(--moss)" }}>
              В проекте: {r.object}
            </p>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- VISIT / SAMPLES ---------- */
export function Visit() {
  const { showToast } = useStore();
  const [tab, setTab] = useState<"showroom" | "samples">("showroom");
  const [sent, setSent] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("13:00");
  const [drink, setDrink] = useState("Спешелти-кофе");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [samples, setSamples] = useState<string[]>(["Молочный букле", "Копчёный дуб"]);
  const [address, setAddress] = useState("");

  const toggleSample = (m: string) => {
    setSamples((prev) => {
      if (prev.includes(m)) return prev.filter((x) => x !== m);
      if (prev.length >= 5) {
        showToast("В бокс помещается только 5 образцов");
        return prev;
      }
      return [...prev, m];
    });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === "showroom" && (!date || !name || !phone)) {
      showToast("Заполните имя, телефон и дату");
      return;
    }
    if (tab === "samples" && (samples.length === 0 || !address || !name || !phone)) {
      showToast("Выберите образцы и укажите адрес");
      return;
    }
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setName("");
    setPhone("");
    setDate("");
    setAddress("");
  };

  return (
    <section id="visit" className="scroll-mt-20 border-t py-16 lg:py-24" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="06"
              eyebrow="Приватный визит"
              title={
                <>
                  Потрогайте всё <em className="display-italic" style={{ color: "var(--accent)" }}>руками</em>
                </>
              }
              sub="Мебель KÓRA нельзя понять по фото. Приезжайте в шоурум на Никитской — или закажите бокс с образцами домой. Бесплатно."
            />
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border p-5" style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}>
                <span className="rounded-full p-2.5" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}><MapPin size={16} /></span>
                <div>
                  <p className="text-[14px] font-semibold">Шоурум на Никитской, 24</p>
                  <p className="mt-0.5 text-[13px] opacity-60">Ежедневно 11:00–21:00 · парковка во дворе · можно с собаками</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-2xl border p-5" style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}>
                <span className="rounded-full p-2.5" style={{ background: "var(--moss-soft)", color: "var(--moss)" }}><Gift size={16} /></span>
                <div>
                  <p className="text-[14px] font-semibold">Бокс образцов — 0 ₽</p>
                  <p className="mt-0.5 text-[13px] opacity-60">До 5 материалов + масло для ухода в подарок. Доставка 1–3 дня.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl border p-6 sm:p-8 lg:col-span-7"
            style={{ borderColor: "var(--line)", background: "var(--bg-card)", boxShadow: "var(--shadow)" }}
          >
            {/* tabs */}
            <div className="grid grid-cols-2 rounded-full border p-1" style={{ borderColor: "var(--line)" }}>
              {(
                [
                  ["showroom", "Записаться в шоурум"],
                  ["samples", "Коробка образцов"],
                ] as const
              ).map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => {
                    setTab(v);
                    setSent(false);
                  }}
                  className="rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-300"
                  style={{ background: tab === v ? "var(--ink)" : "transparent", color: tab === v ? "var(--bg)" : "var(--muted)" }}
                >
                  {l}
                </button>
              ))}
            </div>

            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ background: "var(--moss)", color: "#fff" }}>
                  <Check size={26} />
                </span>
                <h3 className="font-display mt-5 text-3xl font-light">
                  {tab === "showroom" ? "Столик у окна — ваш" : "Бокс уже собирают"}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-[14px] opacity-60">
                  {tab === "showroom"
                    ? `Ждём ${name || "вас"} ${date || "в ближайшие дни"} в ${time}. ${drink} будет горячим, диван NÓVA — свободным.`
                    : `${samples.length} ${samples.length === 1 ? "образец" : "образца"} едут на адрес: ${address}. Курьер напишет за час.`}
                </p>
                <button onClick={reset} className="mt-6 rounded-full border px-6 py-2.5 text-[13px] font-semibold" style={{ borderColor: "var(--line-strong)" }}>
                  Записать ещё кого-нибудь
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="mt-6">
                {tab === "showroom" ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Имя</span>
                      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Как к вам обращаться" className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-[14px] outline-none transition focus:border-[var(--accent)]" style={{ borderColor: "var(--line)" }} />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Телефон</span>
                      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 (___) ___-__-__" className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-[14px] outline-none" style={{ borderColor: "var(--line)" }} />
                    </label>
                    <label className="block">
                      <span className="font-mono flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] opacity-60"><CalendarDays size={11} /> Дата визита</span>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min="2026-12-10" className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-[14px] outline-none" style={{ borderColor: "var(--line)" }} />
                    </label>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Время</span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {["11:30", "13:00", "16:00", "18:30", "20:00"].map((t) => (
                          <button type="button" key={t} onClick={() => setTime(t)} className="font-mono rounded-full border px-3.5 py-2 text-[12px] transition" style={{ borderColor: time === t ? "var(--accent)" : "var(--line)", background: time === t ? "var(--accent-soft)" : "transparent" }}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-mono flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] opacity-60"><Coffee size={11} /> Что налить?</span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {["Спешелти-кофе", "Матча на овсяном", "Травяной чай", "Просто воду"].map((d) => (
                          <button type="button" key={d} onClick={() => setDrink(d)} className="rounded-full border px-4 py-2 text-[12.5px] font-medium transition" style={{ borderColor: drink === d ? "var(--accent)" : "var(--line)", background: drink === d ? "var(--accent-soft)" : "transparent" }}>
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Выберите до 5 материалов</span>
                      <span className="font-mono text-[11px]" style={{ color: "var(--accent)" }}>{samples.length} / 5</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {SAMPLE_MATERIALS.map((m) => {
                        const active = samples.includes(m);
                        return (
                          <button type="button" key={m} onClick={() => toggleSample(m)} className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12.5px] font-medium transition" style={{ borderColor: active ? "var(--accent)" : "var(--line)", background: active ? "var(--accent-soft)" : "transparent" }}>
                            {active ? <Check size={13} style={{ color: "var(--accent)" }} /> : <Plus size={13} className="opacity-50" />}
                            {m}
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Имя</span>
                        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Имя получателя" className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-[14px] outline-none" style={{ borderColor: "var(--line)" }} />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Телефон</span>
                        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 (___) ___-__-__" className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-[14px] outline-none" style={{ borderColor: "var(--line)" }} />
                      </label>
                    </div>
                    <label className="mt-4 block">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Адрес доставки бокса</span>
                      <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Город, улица, дом, квартира" className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-[14px] outline-none" style={{ borderColor: "var(--line)" }} />
                    </label>
                  </div>
                )}
                <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[14px] font-semibold text-[#F4F1EA] transition hover:opacity-90" style={{ background: "var(--ink)" }}>
                  {tab === "showroom" ? "Забронировать визит" : "Заказать бокс бесплатно"} <ArrowRight size={15} />
                </button>
                <p className="font-mono mt-3 text-center text-[10px] uppercase tracking-[0.18em] opacity-45">
                  Никакого спама · Только тёплые письма
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function RoomPromoStrip() {
  const { setQuickViewId } = useStore();
  return (
    <section className="border-t" style={{ borderColor: "var(--line)" }}>
      <div className="mx-auto grid max-w-[1500px] gap-0 sm:grid-cols-3">
        {PRODUCTS.slice(0, 3).map((p) => (
          <button
            key={p.id}
            onClick={() => setQuickViewId(p.id)}
            className="group relative overflow-hidden border-b p-0 text-left last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            style={{ borderColor: "var(--line)" }}
          >
            <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[16/10]">
              <SafeImage src={p.images[2] ?? p.images[0]} alt={p.fullName} className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/30 transition group-hover:bg-black/20" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/70">{p.short}</p>
                  <p className="font-display text-2xl text-white">{p.name}</p>
                </div>
                <span className="font-mono text-[12px] text-white/90">→</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
