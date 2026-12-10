import { useRef, useState, type CSSProperties } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, Plus, X } from "lucide-react";
import { HERO_IMAGE, formatPrice } from "../data/products";
import { useStore } from "../store";
import { Magnetic, SafeImage } from "./primitives";

const HOTSPOTS = [
  { id: "nova", x: 22, y: 70, label: "Диван NÓVA", align: "left" as const },
  { id: "sol", x: 60, y: 80, label: "Столик SÓL", align: "center" as const },
  { id: "lumen", x: 78, y: 45, label: "Торшер LÚMEN", align: "right" as const },
];

function HotspotCard({ id, align, onClose }: { id: string; align: "left" | "center" | "right"; onClose: () => void }) {
  const { productById, setQuickViewId, addToCart } = useStore();
  const p = productById(id);
  const anchor: CSSProperties =
    align === "center"
      ? { left: "50%", transform: "translateX(-50%)" }
      : align === "right"
        ? { right: "-46px" }
        : { left: "-46px" };
  return (
    <div className="absolute z-20" style={{ bottom: "calc(100% + 16px)", ...anchor }} onClick={(e) => e.stopPropagation()}>
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-[228px] overflow-hidden rounded-2xl border shadow-2xl sm:w-[240px]"
      style={{
        background: "var(--glass)",
        borderColor: "var(--glass-border)",
      }}
    >
      <div className="relative h-[120px] overflow-hidden">
        <SafeImage src={p.images[0]} alt={p.fullName} className="h-full w-full object-cover" eager />
        <button
          onClick={onClose}
          className="absolute right-2 top-2 rounded-full bg-black/40 p-1 text-white backdrop-blur transition hover:bg-black/60"
          aria-label="Закрыть"
        >
          <X size={12} />
        </button>
      </div>
      <div className="p-3.5">
        <p className="font-mono text-[9px] uppercase tracking-[0.24em] opacity-60">{p.short}</p>
        <p className="font-display mt-0.5 text-[19px] font-medium leading-tight">{p.fullName}</p>
        <p className="mt-1 text-[11px] opacity-60">{p.materials}</p>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="font-mono text-[13px] font-medium">{formatPrice(p.price)}</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => {
                onClose();
                setQuickViewId(p.id);
              }}
              className="rounded-full px-3 py-1.5 text-[11px] font-semibold transition hover:opacity-85"
              style={{ background: "var(--ink)", color: "var(--bg)" }}
            >
              Подробнее
            </button>
            <button
              onClick={() => addToCart(p.id)}
              className="rounded-full border p-1.5 transition hover:scale-105"
              style={{ borderColor: "var(--line-strong)" }}
              aria-label="В корзину"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
    </div>
  );
}

export function Hero() {
  const { setQuickViewId } = useStore();
  const [activeHot, setActiveHot] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = ["Скульптурные формы", "для тихой жизни"];

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-[76px] sm:pt-[88px]">
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--hero-glow)" }} />
      <div className="mx-auto grid max-w-[1500px] gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-10 lg:pb-14">
        {/* left editorial */}
        <motion.div style={{ opacity: fade }} className="flex flex-col justify-center pt-6 lg:col-span-5 lg:pt-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "var(--accent)" }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-70 sm:text-[11px]">
              Коллекция 2026 · Ручная работа
            </span>
          </motion.div>

          <h1 className="font-display mt-6 text-[clamp(2.8rem,6.2vw,5.4rem)] font-light leading-[0.98] tracking-[-0.01em]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 1 ? (
                    <>
                      для <em className="display-italic" style={{ color: "var(--accent)" }}>тихой</em> жизни
                    </>
                  ) : (
                    l
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-5 max-w-md text-[15px] leading-relaxed opacity-70"
          >
            Мебель, которую хочется <em className="font-display text-[17px]">чувствовать</em> — травертин, копчёный дуб,
            лён и латунь. Каждый объект получает индивидуальный номер и паспорт ремесла.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#collection"
                className="group flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[14px] font-semibold text-[#F4F1EA] transition"
                style={{ background: "var(--ink)" }}
                data-cursor="Смотреть"
              >
                Смотреть коллекцию
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#atelier"
                className="rounded-full border px-7 py-3.5 text-[14px] font-semibold transition hover:bg-[var(--accent-soft)]"
                style={{ borderColor: "var(--line-strong)" }}
              >
                Собрать диван
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="font-mono mt-10 hidden gap-6 text-[10px] uppercase tracking-[0.22em] opacity-50 lg:flex"
          >
            <span>Москва · Милан</span>
            <span>08 объектов</span>
            <span>№ 001 — 412</span>
          </motion.div>
        </motion.div>

        {/* right hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-7"
        >
          <div
            className="relative overflow-hidden rounded-[20px] border"
            style={{ borderColor: "var(--line)", boxShadow: "var(--shadow)" }}
            data-cursor="Детали"
          >
            <motion.div style={{ y: imgY, willChange: "transform" }} className="relative aspect-[4/3.4] sm:aspect-[16/10] lg:aspect-auto lg:h-[calc(100vh-170px)] lg:min-h-[560px]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Гостиная Тишины — интерьер KÓRA Atelier"
                eager
                grade={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              {/* night spotlight */}
              <div className="pointer-events-none absolute inset-0" style={{ background: "var(--spot)" }} />
            </motion.div>

            {/* hotspots */}
            {HOTSPOTS.map((h) => (
              <div
                key={h.id}
                className="absolute"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHot(activeHot === h.id ? null : h.id);
                  }}
                  onMouseEnter={() => setActiveHot(h.id)}
                  className="group relative flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  aria-label={h.label}
                >
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--accent)", animation: "hotspot-ping 2.4s cubic-bezier(0,0,0.2,1) infinite" }}
                  />
                  <span
                    className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/60 text-white shadow-lg backdrop-blur transition-transform group-hover:scale-110"
                    style={{ background: activeHot === h.id ? "var(--accent)" : "rgba(20,18,16,0.55)" }}
                  >
                    <Plus size={14} className={`transition-transform duration-300 ${activeHot === h.id ? "rotate-45" : ""}`} />
                  </span>
                </button>
                <AnimatePresence>
                  {activeHot === h.id && <HotspotCard id={h.id} align={h.align} onClose={() => setActiveHot(null)} />}
                </AnimatePresence>
              </div>
            ))}

            {/* caption */}
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full py-2 pl-4 pr-5 backdrop-blur-xl" style={{ background: "rgba(15,14,12,0.5)", border: "1px solid rgba(255,255,255,0.18)" }}>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/90">
                Сцена 01 — «Гостиная Тишины»
              </span>
              <button onClick={() => setQuickViewId("nova")} className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8B48F] hover:text-white">
                Shop →
              </button>
            </div>
            <div className="font-mono absolute right-4 top-4 hidden rounded-full px-3 py-1.5 text-[10px] tracking-[0.2em] text-white/90 sm:block" style={{ background: "rgba(15,14,12,0.45)", border: "1px solid rgba(255,255,255,0.16)" }}>
              55.75°N — IN SITU
            </div>
          </div>
        </motion.div>
      </div>

      {/* bottom meta */}
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 pb-6 sm:px-6 lg:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.26em] opacity-50">
          Коллекция 2026 / Ручная работа / Москва · Милан
        </p>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] opacity-50">Листайте</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border" style={{ borderColor: "var(--line)" }}>
            <ArrowDown size={14} className="animate-bounce" />
          </span>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-8 w-px overflow-hidden" style={{ background: "var(--line)" }}>
            <span className="animate-scroll-line block h-full w-px" style={{ background: "var(--accent)" }} />
          </span>
        </div>
      </div>
    </section>
  );
}
