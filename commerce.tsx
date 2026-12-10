import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Check, DraftingCompass, Heart, Image as ImageIcon, Minus, Plus,
  Search, ShoppingBag, Trash2, Truck, X,
} from "lucide-react";
import { PRODUCTS, formatPrice } from "../data/products";
import { productPrice, useStore } from "../store";
import { Blueprint, SafeImage } from "./primitives";

/* ---------- QUICK VIEW ---------- */
export function QuickView() {
  const { quickViewId, setQuickViewId, addToCart, toggleMood, moodboard } = useStore();
  const [mode, setMode] = useState<"photo" | "blueprint">("photo");
  const [imgIdx, setImgIdx] = useState(0);
  const [finish, setFinish] = useState(0);

  useEffect(() => {
    setMode("photo");
    setImgIdx(0);
    setFinish(0);
  }, [quickViewId]);

  const p = quickViewId ? PRODUCTS.find((x) => x.id === quickViewId) ?? null : null;

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-6"
          style={{ background: "rgba(15,14,12,0.55)", backdropFilter: "blur(8px)" }}
          onClick={() => setQuickViewId(null)}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl sm:rounded-3xl lg:grid-cols-2 lg:overflow-hidden"
            style={{ background: "var(--bg-card)", boxShadow: "var(--shadow)" }}
          >
            <button
              onClick={() => setQuickViewId(null)}
              className="absolute right-4 top-4 z-10 rounded-full p-2.5 transition hover:scale-105"
              style={{ background: "var(--glass)", border: "1px solid var(--glass-border)", color: "var(--ink)" }}
              aria-label="Закрыть"
            >
              <X size={17} />
            </button>

            {/* left: gallery / blueprint */}
            <div className="p-4 sm:p-6 lg:max-h-[94vh] lg:overflow-y-auto" style={{ background: "var(--bg-soft)" }}>
              <div className="flex items-center justify-between">
                <div className="flex rounded-full border p-1" style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}>
                  <button
                    onClick={() => setMode("photo")}
                    className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-all"
                    style={{ background: mode === "photo" ? "var(--ink)" : "transparent", color: mode === "photo" ? "var(--bg)" : "var(--muted)" }}
                  >
                    <ImageIcon size={13} /> Фото
                  </button>
                  <button
                    onClick={() => setMode("blueprint")}
                    className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-all"
                    style={{ background: mode === "blueprint" ? "var(--ink)" : "transparent", color: mode === "blueprint" ? "var(--bg)" : "var(--muted)" }}
                  >
                    <DraftingCompass size={13} /> Чертёж
                  </button>
                </div>
                <span className="font-mono hidden text-[10px] uppercase tracking-[0.2em] opacity-50 sm:inline">KR-{p.name}</span>
              </div>

              <div className="mt-4">
                {mode === "photo" ? (
                  <>
                    <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={imgIdx}
                          initial={{ opacity: 0, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.45 }}
                          className="absolute inset-0"
                        >
                          <SafeImage src={p.images[imgIdx]} alt={p.fullName} eager className="h-full w-full object-cover" />
                        </motion.div>
                      </AnimatePresence>
                      {p.badge && (
                        <span className="font-mono absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur" style={{ background: "rgba(15,14,12,0.6)", border: "1px solid rgba(255,255,255,0.2)" }}>
                          {p.badge.label}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {p.images.map((src, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIdx(i)}
                          className="aspect-[4/3] overflow-hidden rounded-xl border-2 transition"
                          style={{ borderColor: imgIdx === i ? "var(--accent)" : "transparent", opacity: imgIdx === i ? 1 : 0.7 }}
                        >
                          <SafeImage src={src} alt={`${p.name} — ракурс ${i + 1}`} className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                    <Blueprint product={p} />
                    <div className="font-mono mt-3 grid grid-cols-2 gap-2 text-[11px]">
                      <div className="rounded-xl border px-3.5 py-2.5" style={{ borderColor: "var(--line)" }}>
                        <span className="opacity-50">ВЕС</span> · <b>{p.dims.weight} кг</b>
                      </div>
                      <div className="rounded-xl border px-3.5 py-2.5" style={{ borderColor: "var(--line)" }}>
                        <span className="opacity-50">ЧЕЛОВЕК</span> · <b>175 см</b>
                      </div>
                      {p.dims.seatH && (
                        <div className="col-span-2 rounded-xl border px-3.5 py-2.5" style={{ borderColor: "var(--line)", background: "var(--accent-soft)" }}>
                          <span className="opacity-60">ВЫСОТА ПОСАДКИ</span> · <b>{p.dims.seatH} мм</b> — проверено посадкой 2 400 человек
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* right: info */}
            <div className="flex flex-col p-6 sm:p-8 lg:max-h-[94vh] lg:overflow-y-auto">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em]" style={{ color: "var(--accent)" }}>
                {p.short} · {p.rooms.join(" / ")}
              </p>
              <h3 className="font-display mt-2 text-[clamp(1.9rem,3.4vw,2.7rem)] font-light leading-[1.02]">{p.fullName}</h3>
              <p className="mt-2 text-[13px] opacity-60">{p.materials}</p>
              <p className="mt-4 text-[14px] leading-relaxed opacity-80">{p.description}</p>
              <p className="font-display mt-3 border-l-2 pl-4 text-[15px] italic leading-relaxed opacity-75" style={{ borderColor: "var(--accent)" }}>
                {p.designerNote}
              </p>

              {/* specs */}
              <div className="font-mono mt-5 grid grid-cols-3 gap-2 text-center text-[11px]">
                {[
                  [`${p.dims.w}`, "ширина, мм"],
                  [`${p.dims.d}`, "глубина, мм"],
                  [`${p.dims.h}`, "высота, мм"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-xl border px-2 py-3" style={{ borderColor: "var(--line)" }}>
                    <div className="text-[14px] font-medium">{v}</div>
                    <div className="mt-0.5 text-[9px] uppercase tracking-[0.14em] opacity-50">{l}</div>
                  </div>
                ))}
              </div>

              {/* finishes */}
              <p className="font-mono mt-5 text-[10px] uppercase tracking-[0.24em] opacity-60">Отделка · {p.finishes[finish]}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {p.finishes.map((f, i) => (
                  <button
                    key={f}
                    onClick={() => setFinish(i)}
                    className="rounded-full border px-4 py-2 text-[12px] font-medium transition"
                    style={{
                      borderColor: finish === i ? "var(--accent)" : "var(--line)",
                      background: finish === i ? "var(--accent-soft)" : "transparent",
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="mt-auto pt-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-50">Цена</p>
                    <p className="font-mono mt-1 text-[26px] font-medium">{formatPrice(p.price)}</p>
                  </div>
                  <p className="font-mono flex items-center gap-1.5 text-[11px]" style={{ color: "var(--moss)" }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--moss)" }} />
                    {p.badge?.label.includes("заказ") ? "6 недель" : "В шоуруме · сегодня"}
                  </p>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => {
                      addToCart(p.id, { finish: p.finishes[finish] });
                      setQuickViewId(null);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-[#F4F1EA] transition hover:opacity-90"
                    style={{ background: "var(--ink)" }}
                  >
                    <ShoppingBag size={15} /> В корзину
                  </button>
                  <button
                    onClick={() => toggleMood(p.id)}
                    aria-label="В мудборд"
                    className="rounded-full border p-3.5 transition hover:scale-105"
                    style={{
                      borderColor: "var(--line-strong)",
                      background: moodboard.includes(p.id) ? "var(--accent)" : "transparent",
                      color: moodboard.includes(p.id) ? "#fff" : "var(--ink)",
                    }}
                  >
                    <Heart size={17} fill={moodboard.includes(p.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- SEARCH PALETTE ---------- */
export function SearchPalette() {
  const { searchOpen, setSearchOpen, setQuickViewId, addToCart } = useStore();
  const [q, setQ] = useState("");

  useEffect(() => {
    if (searchOpen) setQ("");
  }, [searchOpen]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return PRODUCTS;
    return PRODUCTS.filter((p) =>
      [p.fullName, p.name, p.short, p.materials, p.rooms.join(" "), p.finishes.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [q]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[10vh]"
          style={{ background: "rgba(15,14,12,0.5)", backdropFilter: "blur(8px)" }}
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ y: -18, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -12, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border"
            style={{ background: "var(--bg-card)", borderColor: "var(--line)", boxShadow: "var(--shadow)" }}
          >
            <div className="flex items-center gap-3 border-b px-5 py-4" style={{ borderColor: "var(--line)" }}>
              <Search size={18} className="shrink-0 opacity-50" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) {
                    setSearchOpen(false);
                    setQuickViewId(results[0].id);
                  }
                }}
                placeholder="Диван, травертин, спальня, латунь…"
                className="w-full bg-transparent text-[15px] outline-none placeholder:opacity-40"
              />
              <kbd className="font-mono hidden rounded-md border px-2 py-1 text-[10px] opacity-50 sm:inline" style={{ borderColor: "var(--line)" }}>ESC</kbd>
            </div>
            <div className="max-h-[46vh] overflow-y-auto p-2.5">
              {results.length === 0 && (
                <p className="px-4 py-8 text-center text-[14px] opacity-55">
                  Ничего не нашли — попробуйте «дуб», «лён» или «свет»
                </p>
              )}
              {results.map((p) => (
                <div
                  key={p.id}
                  className="group flex cursor-pointer items-center gap-4 rounded-xl px-3 py-2.5 transition hover:bg-[var(--accent-soft)]"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuickViewId(p.id);
                  }}
                >
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                    <SafeImage src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold">{p.fullName}</p>
                    <p className="font-mono truncate text-[11px] opacity-50">{p.materials} · {p.rooms[0]}</p>
                  </div>
                  <span className="font-mono hidden text-[12px] sm:inline">{formatPrice(p.price)}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(p.id);
                    }}
                    aria-label="В корзину"
                    className="rounded-full border p-2 opacity-0 transition group-hover:opacity-100"
                    style={{ borderColor: "var(--line-strong)" }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              ))}
            </div>
            <div className="font-mono flex items-center justify-between border-t px-5 py-3 text-[10px] uppercase tracking-[0.18em] opacity-50" style={{ borderColor: "var(--line)" }}>
              <span>{results.length} объекта</span>
              <span>Enter — открыть первый</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- MOODBOARD DRAWER ---------- */
export function MoodboardDrawer() {
  const { moodOpen, setMoodOpen, moodboard, toggleMood, clearMood, productById, addToCart, setQuickViewId } = useStore();
  const items = moodboard.map((id) => productById(id)).filter(Boolean);
  const total = items.reduce((s, p) => s + p.price, 0);

  return (
    <AnimatePresence>
      {moodOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110]"
            style={{ background: "rgba(15,14,12,0.45)", backdropFilter: "blur(6px)" }}
            onClick={() => setMoodOpen(false)}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="fixed bottom-0 left-0 top-0 z-[111] flex w-full max-w-md flex-col"
            style={{ background: "var(--bg-card)", boxShadow: "var(--shadow)" }}
          >
            <div className="flex items-center justify-between border-b px-6 py-5" style={{ borderColor: "var(--line)" }}>
              <div>
                <h3 className="font-display text-2xl font-medium">Мой мудборд</h3>
                <p className="font-mono mt-0.5 text-[10px] uppercase tracking-[0.22em] opacity-50">
                  {items.length} предмета · палитра проекта
                </p>
              </div>
              <button onClick={() => setMoodOpen(false)} className="rounded-full border p-2.5" style={{ borderColor: "var(--line)" }} aria-label="Закрыть">
                <X size={16} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                  <Heart size={24} />
                </span>
                <p className="font-display mt-5 text-2xl font-light">Пока здесь тихо</p>
                <p className="mt-2 text-[13.5px] opacity-60">Нажимайте на сердечко в каталоге — и собирайте палитру будущей комнаты.</p>
                <button onClick={() => setMoodOpen(false)} className="mt-6 rounded-full px-6 py-3 text-[13px] font-semibold text-[#F4F1EA]" style={{ background: "var(--ink)" }}>
                  Смотреть коллекцию
                </button>
              </div>
            ) : (
              <>
                {/* palette strip */}
                <div className="border-b px-6 py-4" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Сочетание проекта</p>
                  <div className="mt-2.5 flex h-12 overflow-hidden rounded-xl border" style={{ borderColor: "var(--line)" }}>
                    {items.map((p) => (
                      <div key={p.id} className="flex-1 transition-all" style={{ background: p.swatch }} title={p.name} />
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {items.map((p) => (
                      <span key={p.id} className="font-mono flex items-center gap-1.5 text-[10px] opacity-70">
                        <span className="h-2.5 w-2.5 rounded-full border" style={{ background: p.swatch, borderColor: "var(--line-strong)" }} />
                        {p.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  {items.map((p) => (
                    <div key={p.id} className="flex items-center gap-4 border-b py-3.5 last:border-0" style={{ borderColor: "var(--line)" }}>
                      <button onClick={() => { setMoodOpen(false); setQuickViewId(p.id); }} className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <SafeImage src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-semibold">{p.fullName}</p>
                        <p className="font-mono mt-0.5 text-[11px] opacity-50">{formatPrice(p.price)}</p>
                      </div>
                      <button onClick={() => addToCart(p.id)} className="rounded-full border p-2 transition hover:scale-105" style={{ borderColor: "var(--line-strong)" }} aria-label="В корзину">
                        <Plus size={14} />
                      </button>
                      <button onClick={() => toggleMood(p.id)} className="rounded-full p-2 opacity-50 transition hover:opacity-100" aria-label="Убрать">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="border-t p-6" style={{ borderColor: "var(--line)" }}>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] opacity-70">Сумма проекта</span>
                    <span className="font-mono text-[20px] font-medium">{formatPrice(total)}</span>
                  </div>
                  <button
                    onClick={() => {
                      items.forEach((p) => addToCart(p.id));
                      setMoodOpen(false);
                    }}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-[#F4F1EA]"
                    style={{ background: "var(--ink)" }}
                  >
                    Добавить всё в корзину <ArrowRight size={15} />
                  </button>
                  <button onClick={clearMood} className="mt-2.5 w-full text-center text-[12.5px] opacity-50 transition hover:opacity-100">
                    Очистить мудборд
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ---------- CART DRAWER ---------- */
export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, updateQty, removeItem, subtotal, setCheckoutOpen, productById, showToast } = useStore();
  const [whiteGloves, setWhiteGloves] = useState(true);
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - discount;
  const delivery = afterDiscount === 0 ? 0 : afterDiscount >= 250000 ? 0 : whiteGloves ? 9500 : 0;
  const total = afterDiscount + delivery;

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "KORA10") {
      setPromoApplied(true);
      showToast("Промокод KORA10 — скидка 10%");
    } else {
      showToast("Такого промокода нет. Подсказка: KORA10");
    }
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110]"
            style={{ background: "rgba(15,14,12,0.45)", backdropFilter: "blur(6px)" }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="fixed bottom-0 right-0 top-0 z-[111] flex w-full max-w-md flex-col"
            style={{ background: "var(--bg-card)", boxShadow: "var(--shadow)" }}
          >
            <div className="flex items-center justify-between border-b px-6 py-5" style={{ borderColor: "var(--line)" }}>
              <div>
                <h3 className="font-display text-2xl font-medium">Корзина</h3>
                <p className="font-mono mt-0.5 text-[10px] uppercase tracking-[0.22em] opacity-50">
                  {cart.reduce((s, i) => s + i.qty, 0)} предмета
                </p>
              </div>
              <button onClick={() => setCartOpen(false)} className="rounded-full border p-2.5" style={{ borderColor: "var(--line)" }} aria-label="Закрыть">
                <X size={16} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                  <ShoppingBag size={24} />
                </span>
                <p className="font-display mt-5 text-2xl font-light">Корзина ждёт прекрасного</p>
                <p className="mt-2 text-[13.5px] opacity-60">Загляните в коллекцию — там восемь объектов, и все достойны.</p>
                <button onClick={() => setCartOpen(false)} className="mt-6 rounded-full px-6 py-3 text-[13px] font-semibold text-[#F4F1EA]" style={{ background: "var(--ink)" }}>
                  К коллекции
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  {cart.map((item) => {
                    const p = productById(item.productId);
                    const unit = productPrice(item);
                    const was = item.priceOverride ?? item.custom?.unitPrice ?? null;
                    const baseUnit = p.price;
                    return (
                      <div key={item.key} className="flex gap-4 border-b py-4 last:border-0" style={{ borderColor: "var(--line)" }}>
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                          <SafeImage src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate text-[14px] font-semibold">{item.bundle ? `${p.name} · сет` : p.fullName}</p>
                              {item.custom ? (
                                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] opacity-60">
                                  <span className="inline-flex items-center gap-1">
                                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.custom.fabricColor }} />
                                    {item.custom.fabricName}
                                  </span>
                                  <span>·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.custom.baseColor }} />
                                    {item.custom.baseName}
                                  </span>
                                  <span className="block w-full">{item.custom.configName}</span>
                                </p>
                              ) : (
                                <p className="mt-0.5 text-[11px] opacity-60">
                                  {item.finish ?? p.materials}{item.bundle ? ` · ${item.bundle}` : ""}
                                </p>
                              )}
                            </div>
                            <button onClick={() => removeItem(item.key)} className="opacity-40 transition hover:opacity-100" aria-label="Удалить">
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full border px-1 py-1" style={{ borderColor: "var(--line)" }}>
                              <button onClick={() => updateQty(item.key, item.qty - 1)} className="rounded-full p-1.5 transition hover:bg-[var(--accent-soft)]" aria-label="Меньше">
                                <Minus size={12} />
                              </button>
                              <span className="font-mono w-6 text-center text-[13px]">{item.qty}</span>
                              <button onClick={() => updateQty(item.key, item.qty + 1)} className="rounded-full p-1.5 transition hover:bg-[var(--accent-soft)]" aria-label="Больше">
                                <Plus size={12} />
                              </button>
                            </div>
                            <span className="text-right">
                              {was !== null && baseUnit > unit && (
                                <span className="font-mono mr-2 text-[11px] opacity-45 line-through">{formatPrice(baseUnit * item.qty)}</span>
                              )}
                              <span className="font-mono text-[13.5px] font-medium">{formatPrice(unit * item.qty)}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* white gloves */}
                  <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition hover:border-[var(--accent)]" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
                    <input type="checkbox" checked={whiteGloves} onChange={(e) => setWhiteGloves(e.target.checked)} className="mt-1 h-4 w-4 accent-[#B85D3B]" />
                    <div className="flex-1">
                      <p className="flex items-center gap-2 text-[13.5px] font-semibold">
                        <Truck size={15} style={{ color: "var(--accent)" }} /> Доставка «Белые перчатки»
                      </p>
                      <p className="mt-1 text-[12px] opacity-60">Бережный занос, сборка и вывоз упаковки. Бесплатно от 250 000 ₽.</p>
                    </div>
                    <span className="font-mono text-[12px]">{afterDiscount >= 250000 ? "0 ₽" : "9 500 ₽"}</span>
                  </label>

                  {/* promo */}
                  <div className="mt-3">
                    {promoApplied ? (
                      <div className="flex items-center justify-between rounded-2xl border px-4 py-3" style={{ borderColor: "var(--moss)", background: "var(--moss-soft)" }}>
                        <span className="font-mono flex items-center gap-2 text-[12px]" style={{ color: "var(--moss)" }}>
                          <Check size={14} /> KORA10 · −10% применён
                        </span>
                        <button onClick={() => { setPromoApplied(false); setPromo(""); }} className="text-[12px] opacity-60 hover:opacity-100">Убрать</button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          value={promo}
                          onChange={(e) => setPromo(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                          placeholder="Промокод (попробуйте KORA10)"
                          className="font-mono w-full rounded-2xl border bg-transparent px-4 py-3 text-[12.5px] outline-none"
                          style={{ borderColor: "var(--line)" }}
                        />
                        <button onClick={applyPromo} className="shrink-0 rounded-2xl px-5 text-[13px] font-semibold" style={{ background: "var(--ink)", color: "var(--bg)" }}>
                          ОК
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t p-6" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
                  <div className="space-y-1.5 text-[13px]">
                    <div className="flex justify-between opacity-70">
                      <span>Подытог</span>
                      <span className="font-mono">{formatPrice(subtotal)}</span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between" style={{ color: "var(--moss)" }}>
                        <span>Скидка KORA10</span>
                        <span className="font-mono">−{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between opacity-70">
                      <span>Доставка</span>
                      <span className="font-mono">{delivery === 0 ? "Бесплатно" : formatPrice(delivery)}</span>
                    </div>
                    <div className="flex items-end justify-between border-t pt-2.5" style={{ borderColor: "var(--line)" }}>
                      <span className="font-semibold">Итого</span>
                      <span className="font-mono text-[22px] font-medium">{formatPrice(total)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutOpen(true);
                    }}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[14px] font-semibold text-white transition hover:brightness-110"
                    style={{ background: "var(--accent)" }}
                  >
                    Оформить заказ <ArrowRight size={15} />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ---------- CHECKOUT ---------- */
export function Checkout() {
  const { checkoutOpen, setCheckoutOpen, cart, subtotal, clearCart, showToast } = useStore();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [orderNo, setOrderNo] = useState("KR-2026-481");
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "Москва", address: "", pay: "Картой онлайн", comment: "" });
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (checkoutOpen) {
      setStep(1);
      setDone(false);
      setErrors([]);
      setOrderNo(`KR-2026-${Math.floor(400 + Math.random() * 500)}`);
    }
  }, [checkoutOpen]);

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validateStep = (s: number) => {
    const errs: string[] = [];
    if (s === 1) {
      if (form.name.trim().length < 2) errs.push("name");
      if (form.phone.replace(/\D/g, "").length < 10) errs.push("phone");
      if (!form.email.includes("@")) errs.push("email");
    }
    if (s === 2) {
      if (form.address.trim().length < 5) errs.push("address");
    }
    setErrors(errs);
    if (errs.length) showToast("Проверьте выделенные поля");
    return errs.length === 0;
  };

  const finish = () => {
    setDone(true);
    clearCart();
  };

  const inputCls = (_bad?: boolean) =>
    `mt-1.5 w-full rounded-xl border bg-transparent px-4 py-3 text-[14px] outline-none transition`;

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] flex items-end justify-center sm:items-center sm:p-6"
          style={{ background: "rgba(15,14,12,0.6)", backdropFilter: "blur(10px)" }}
          onClick={() => !done && setCheckoutOpen(false)}
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[94vh] w-full max-w-lg overflow-y-auto rounded-t-3xl p-6 sm:rounded-3xl sm:p-8"
            style={{ background: "var(--bg-card)", boxShadow: "var(--shadow)" }}
          >
            {done ? (
              <div className="py-6 text-center">
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full"
                  style={{ background: "var(--moss)", color: "#fff" }}
                >
                  <Check size={32} />
                </motion.span>
                <p className="font-mono mt-5 text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--moss)" }}>Заказ оформлен</p>
                <h3 className="font-display mt-2 text-3xl font-light">Заказ #{orderNo} — ваш</h3>
                <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed opacity-65">
                  {form.name || "Друг ателье"}, спасибо за доверие. Персональный менеджер напишет в течение 15 минут,
                  а паспорт изделия уже готовят к гравировке.
                </p>
                <div className="font-mono mx-auto mt-5 grid max-w-sm grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-xl border px-3 py-2.5" style={{ borderColor: "var(--line)" }}>Оплата · {form.pay}</div>
                  <div className="rounded-xl border px-3 py-2.5" style={{ borderColor: "var(--line)" }}>{form.city} · Белые перчатки</div>
                </div>
                <button onClick={() => setCheckoutOpen(false)} className="mt-6 w-full rounded-full py-3.5 text-[14px] font-semibold text-[#F4F1EA]" style={{ background: "var(--ink)" }}>
                  Вернуться в галерею
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[28px] font-medium">Оформление</h3>
                  <button onClick={() => setCheckoutOpen(false)} className="rounded-full border p-2" style={{ borderColor: "var(--line)" }} aria-label="Закрыть">
                    <X size={15} />
                  </button>
                </div>
                {/* steps */}
                <div className="mt-4 flex items-center gap-2">
                  {["Контакты", "Доставка", "Готово"].map((l, i) => {
                    const n = i + 1;
                    const active = step === n;
                    const passed = step > n;
                    return (
                      <div key={l} className="flex flex-1 items-center gap-2">
                        <span
                          className="font-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px]"
                          style={{ background: active || passed ? "var(--accent)" : "var(--bg-soft)", color: active || passed ? "#fff" : "var(--muted)" }}
                        >
                          {passed ? <Check size={12} /> : n}
                        </span>
                        <span className={`text-[12px] font-medium ${active ? "" : "opacity-45"}`}>{l}</span>
                        {n < 3 && <span className="h-px flex-1" style={{ background: "var(--line)" }} />}
                      </div>
                    );
                  })}
                </div>

                {step === 1 && (
                  <div className="mt-5 space-y-3.5">
                    <label className="block text-[12px] font-medium">Имя<input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Анна" className={inputCls(false)} style={{ borderColor: errors.includes("name") ? "var(--accent)" : "var(--line)" }} /></label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="block text-[12px] font-medium">Телефон<input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+7 (___) ___-__-__" className={inputCls(false)} style={{ borderColor: errors.includes("phone") ? "var(--accent)" : "var(--line)" }} /></label>
                      <label className="block text-[12px] font-medium">E-mail<input value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="anna@mail.ru" className={inputCls(false)} style={{ borderColor: errors.includes("email") ? "var(--accent)" : "var(--line)" }} /></label>
                    </div>
                    <button onClick={() => validateStep(1) && setStep(2)} className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-white" style={{ background: "var(--accent)" }}>
                      К доставке <ArrowRight size={15} />
                    </button>
                  </div>
                )}
                {step === 2 && (
                  <div className="mt-5 space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <label className="block text-[12px] font-medium">Город
                        <select value={form.city} onChange={(e) => set("city", e.target.value)} className={inputCls(false)} style={{ borderColor: "var(--line)" }}>
                          {["Москва", "Санкт-Петербург", "Казань", "Сочи", "Екатеринбург", "Другой"].map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </label>
                      <label className="block text-[12px] font-medium">Оплата
                        <select value={form.pay} onChange={(e) => set("pay", e.target.value)} className={inputCls(false)} style={{ borderColor: "var(--line)" }}>
                          {["Картой онлайн", "В шоуруме", "Рассрочка 0-0-12", "Счёт для юрлица"].map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </label>
                    </div>
                    <label className="block text-[12px] font-medium">Адрес<input value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Улица, дом, квартира, этаж" className={inputCls(false)} style={{ borderColor: errors.includes("address") ? "var(--accent)" : "var(--line)" }} /></label>
                    <label className="block text-[12px] font-medium">Комментарий<textarea value={form.comment} onChange={(e) => set("comment", e.target.value)} placeholder="Код домофона, узкий лифт, собака встречает…" rows={2} className={inputCls(false)} style={{ borderColor: "var(--line)" }} /></label>
                    <div className="flex gap-2">
                      <button onClick={() => setStep(1)} className="rounded-full border px-6 py-3.5 text-[14px] font-semibold" style={{ borderColor: "var(--line-strong)" }}>Назад</button>
                      <button onClick={() => validateStep(2) && setStep(3)} className="flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-white" style={{ background: "var(--accent)" }}>
                        Проверить заказ <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}
                {step === 3 && (
                  <div className="mt-5">
                    <div className="rounded-2xl border p-4 text-[13px]" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
                      <p><b>{form.name}</b> · {form.phone}</p>
                      <p className="mt-1 opacity-70">{form.city}, {form.address}</p>
                      <p className="mt-1 opacity-70">{form.pay} · {cart.length} поз. · {formatPrice(subtotal)}</p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button onClick={() => setStep(2)} className="rounded-full border px-6 py-3.5 text-[14px] font-semibold" style={{ borderColor: "var(--line-strong)" }}>Назад</button>
                      <button onClick={finish} className="flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-white" style={{ background: "var(--moss)" }}>
                        <Check size={15} /> Подтвердить заказ
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
