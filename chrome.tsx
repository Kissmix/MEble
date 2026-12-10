import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, Sunset, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { useStore, type LightMode } from "../store";

/* ---------- PRELOADER ---------- */
export function Preloader({ done }: { done: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 1050;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{ background: "#181614" }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="font-display text-[clamp(3rem,8vw,5.5rem)] font-light tracking-[0.08em] text-[#F4F1EA]">
              KÓRA
            </div>
            <div className="font-mono mt-2 text-[10px] uppercase tracking-[0.4em] text-[#8b857a]">
              Atelier — архитектурная мебель
            </div>
          </motion.div>
          <div className="absolute bottom-10 left-0 right-0 mx-auto flex w-[min(420px,80vw)] items-center gap-4">
            <span className="font-mono text-[11px] tabular-nums text-[#8b857a]">00</span>
            <div className="h-px flex-1 bg-white/10">
              <div className="h-px bg-[#B85D3B] transition-all" style={{ width: `${count}%` }} />
            </div>
            <span className="font-mono text-[11px] tabular-nums text-[#F4F1EA]">{String(count).padStart(2, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- CUSTOM CURSOR ---------- */
export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 320, damping: 28, mass: 0.6 });
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = (e.target as HTMLElement).closest?.("[data-cursor]");
      setLabel(t ? t.getAttribute("data-cursor") : null);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[150] flex items-center justify-center"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        animate={{
          width: label ? 76 : 30,
          height: label ? 76 : 30,
          backgroundColor: label ? "rgba(28,27,25,0.82)" : "rgba(28,27,25,0)",
          borderColor: label ? "rgba(28,27,25,0.82)" : "rgba(120,110,95,0.7)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
        style={{ backdropFilter: label ? "blur(2px)" : "none" }}
      >
        {label && (
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#F4F1EA]">{label}</span>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ---------- HEADER ---------- */
const NAV = [
  { label: "Коллекция", href: "#collection" },
  { label: "Ателье", href: "#atelier" },
  { label: "Сеты", href: "#sets" },
  { label: "Ремесло", href: "#craft" },
  { label: "Шоурум", href: "#visit" },
];

function LightSwitch() {
  const { light, setLight } = useStore();
  const modes: { id: LightMode; label: string; icon: React.ReactNode }[] = [
    { id: "morning", label: "Утро", icon: <Sun size={13} /> },
    { id: "sunset", label: "Закат", icon: <Sunset size={13} /> },
    { id: "night", label: "Галерея", icon: <Moon size={13} /> },
  ];
  return (
    <div
      className="flex items-center gap-0.5 rounded-full border p-0.5"
      style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}
      role="group"
      aria-label="Живой свет"
    >
      {modes.map((m) => {
        const active = light === m.id;
        return (
          <button
            key={m.id}
            onClick={() => setLight(m.id)}
            title={m.label}
            className="flex items-center gap-1.5 rounded-full px-2 py-1.5 transition-all duration-500 sm:px-2.5"
            style={{
              background: active ? "var(--ink)" : "transparent",
              color: active ? "var(--bg)" : "var(--muted)",
            }}
          >
            {m.icon}
            <span className={`hidden text-[11px] font-medium lg:inline ${active ? "" : ""}`}>{m.label}</span>
            {active && <span className="h-1 w-1 rounded-full lg:hidden" style={{ background: "var(--accent)" }} />}
          </button>
        );
      })}
    </div>
  );
}

export function Header() {
  const { cartCount, moodboard, setCartOpen, setMoodOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[90] transition-all duration-500"
        style={{
          background: scrolled ? "var(--glass)" : "transparent",
          backdropFilter: scrolled ? "blur(12px) saturate(1.15)" : "none",
          borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        }}
      >
        <div
          className={`mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 transition-all duration-500 sm:px-6 lg:px-10 ${
            scrolled ? "py-2.5" : "py-5"
          }`}
        >
          {/* logo */}
          <a href="#top" className="group flex items-baseline gap-2">
            <span className="font-display text-[26px] font-medium tracking-[0.06em]">KÓRA</span>
            <span className="font-mono hidden text-[9px] uppercase tracking-[0.28em] opacity-60 md:inline">
              Atelier
            </span>
          </a>
          {/* nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="group relative text-[13px] font-medium tracking-wide opacity-70 transition-opacity hover:opacity-100"
              >
                {n.label}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: "var(--accent)" }}
                />
              </a>
            ))}
          </nav>
          {/* right */}
          <div className="flex items-center gap-2 sm:gap-3">
            <LightSwitch />
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-full border px-3 py-2 text-[12px] opacity-70 transition hover:opacity-100 sm:flex"
              style={{ borderColor: "var(--line)" }}
              aria-label="Поиск"
            >
              <Search size={14} />
              <span className="font-mono text-[11px] opacity-70">⌘K</span>
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-full border p-2 sm:hidden"
              style={{ borderColor: "var(--line)" }}
              aria-label="Поиск"
            >
              <Search size={15} />
            </button>
            <button
              onClick={() => setMoodOpen(true)}
              className="relative rounded-full border p-2 transition hover:scale-105"
              style={{ borderColor: "var(--line)" }}
              aria-label="Мудборд"
            >
              <Heart size={15} />
              {moodboard.length > 0 && (
                <span
                  className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
                  style={{ background: "var(--accent)" }}
                >
                  {moodboard.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold text-[#F4F1EA] transition hover:opacity-90"
              style={{ background: "var(--ink)" }}
              aria-label="Корзина"
            >
              <ShoppingBag size={15} />
              <span className="hidden sm:inline">Корзина</span>
              {cartCount > 0 && (
                <span
                  className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold"
                  style={{ background: "var(--accent)", color: "#fff" }}
                >
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-full border p-2 lg:hidden"
              style={{ borderColor: "var(--line)" }}
              aria-label="Меню"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col"
            style={{ background: "var(--bg)" }}
          >
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-display text-2xl tracking-[0.06em]">KÓRA</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="rounded-full border p-2.5"
                style={{ borderColor: "var(--line)" }}
                aria-label="Закрыть"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className="font-display group flex items-center justify-between border-b py-4 text-4xl font-light"
                  style={{ borderColor: "var(--line)" }}
                >
                  {n.label}
                  <ArrowUpRight size={22} className="opacity-30 transition group-hover:opacity-100" style={{ color: "var(--accent)" }} />
                </motion.a>
              ))}
            </nav>
            <div className="px-8 pb-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-50">
                Москва, Большая Никитская, 24 · 11:00–21:00
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- MARQUEE ---------- */
export function Marquee() {
  const items = [
    "Массив копчёного дуба",
    "Римский травертин",
    "Бельгийский лён",
    "Анилиновая кожа",
    "10 лет гарантии",
    "Индивидуальный номер изделия",
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y py-4" style={{ borderColor: "var(--line)", background: "var(--bg)" }}>
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((t, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] opacity-70">{t}</span>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- FOOTER ---------- */
export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  return (
    <footer style={{ background: "#131210", color: "#EFECE6" }} className="relative overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-5 pb-6 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="font-display text-4xl tracking-[0.06em]">KÓRA</div>
            <p className="font-mono mt-2 text-[10px] uppercase tracking-[0.32em] text-[#8b857a]">
              Atelier — архитектурная мебель
            </p>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#b8b2a4]">
              Архитектура, к которой хочется прикоснуться. Проектируем и делаем вручную в Москве и Милане с 2016 года.
            </p>
            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8b857a]">
                Закрытые дропы — раз в месяц, без спама
              </p>
              <form
                className="mt-3 flex max-w-sm items-center gap-2 border-b border-white/20 pb-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!email.includes("@")) {
                    showToast("Проверьте e-mail — что-то не так");
                    return;
                  }
                  showToast("Вы в списке закрытых дропов");
                  setEmail("");
                }}
              >
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ваша@почта.ru"
                  className="w-full bg-transparent text-[14px] text-[#EFECE6] placeholder:text-[#6b655a] focus:outline-none"
                />
                <button aria-label="Подписаться" className="rounded-full bg-[#B85D3B] p-2 text-white transition hover:bg-[#9a4a2e]">
                  <ArrowRight size={15} />
                </button>
              </form>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8b857a]">Магазин</p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#cfc9bc]">
                {["Вся коллекция", "Гостиная", "Столовая", "Спальня", "Свет и акценты", "Сеты со скидкой"].map((l) => (
                  <li key={l}>
                    <a href="#collection" className="transition hover:text-white">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8b857a]">Ателье</p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#cfc9bc]">
                {["Собрать диван NÓVA", "Бокс образцов", "Ремесло", "Архитекторам", "Trade-программа"].map((l) => (
                  <li key={l}>
                    <a href="#atelier" className="transition hover:text-white">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8b857a]">Сервис</p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#cfc9bc]">
                {["Доставка «Белые перчатки»", "Оплата и рассрочка", "10 лет гарантии", "Уход за материалами", "Контакты"].map((l) => (
                  <li key={l}>
                    <a href="#visit" className="transition hover:text-white">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8b857a]">Шоурум</p>
            <p className="font-display mt-4 text-2xl font-light leading-snug">
              Москва,
              <br />
              ул. Большая Никитская, 24
            </p>
            <p className="font-mono mt-3 text-[11px] tracking-[0.18em] text-[#8b857a]">ЕЖЕДНЕВНО 11:00–21:00</p>
            <p className="mt-2 text-[14px] text-[#cfc9bc]">+7 (495) 120-45-67 · hello@kora-atelier.ru</p>
            <a href="#visit" className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-medium transition hover:bg-white hover:text-black">
              Записаться на визит <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="mt-14 select-none overflow-hidden" aria-hidden>
          <div className="font-display whitespace-nowrap text-center font-light leading-[0.85] tracking-[0.04em] text-[#232120]" style={{ fontSize: "clamp(3.4rem, 12.5vw, 12rem)" }}>
            KÓRA ATELIER
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#6b655a]">
            © 2026 KÓRA Atelier · Коллекция 2026
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#6b655a]">
            Москва · Милан · 55.7558° N, 37.6173° E
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- TOAST ---------- */
export function Toast() {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          className="fixed bottom-6 left-1/2 z-[160] -translate-x-1/2"
        >
          <div
            className="flex items-center gap-3 rounded-full border px-5 py-3 text-[13px] font-medium shadow-2xl backdrop-blur-xl"
            style={{ background: "var(--ink)", color: "var(--bg)", borderColor: "var(--line)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
            {toast}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
