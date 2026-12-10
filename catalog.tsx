import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Heart, Plus, ArrowUpDown } from "lucide-react";
import { PRODUCTS, formatPrice, type Room } from "../data/products";
import { useStore } from "../store";
import { SafeImage, SectionHeading } from "./primitives";

const FILTERS: ("Все объекты" | Room)[] = ["Все объекты", "Гостиная", "Столовая", "Спальня", "Свет и акценты"];
type Sort = "default" | "asc" | "desc";

// rhythm: 7/5 alternating
const SPANS = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
];
const ASPECTS = [
  "aspect-[16/11]",
  "aspect-[4/4.4]",
  "aspect-[4/4.2]",
  "aspect-[16/10.4]",
  "aspect-[16/10.6]",
  "aspect-[4/4.3]",
  "aspect-[4/4.2]",
  "aspect-[16/10.4]",
];

function Badge({ label, tone }: { label: string; tone: "accent" | "dark" | "outline" | "moss" }) {
  const styles: Record<string, React.CSSProperties> = {
    accent: { background: "var(--accent)", color: "#fff", border: "1px solid transparent" },
    dark: { background: "rgba(18,17,15,0.85)", color: "#F4F1EA", border: "1px solid rgba(255,255,255,0.15)" },
    outline: { background: "var(--glass)", color: "var(--ink)", border: "1px solid var(--line-strong)" },
    moss: { background: "var(--moss)", color: "#fff", border: "1px solid transparent" },
  };
  return (
    <span
      className="font-mono rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.16em]"
      style={styles[tone]}
    >
      {label}
    </span>
  );
}

export function Catalog() {
  const { setQuickViewId, addToCart, toggleMood, moodboard } = useStore();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Все объекты");
  const [sort, setSort] = useState<Sort>("default");

  const items = useMemo(() => {
    let list = [...PRODUCTS];
    if (filter !== "Все объекты") list = list.filter((p) => p.rooms.includes(filter));
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [filter, sort]);

  return (
    <section id="collection" className="mx-auto max-w-[1500px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          index="01"
          eyebrow="Редакционный каталог"
          title={
            <>
              Восемь объектов, <em className="display-italic" style={{ color: "var(--accent)" }}>ни одного</em> лишнего
            </>
          }
          sub="Мы выпускаем мало — но каждое изделие доводим до музейного состояния. Выберите комнату, и сетка соберётся заново."
        />
        {/* sort */}
        <div className="flex items-center gap-2">
          <ArrowUpDown size={14} className="opacity-50" />
          <div className="flex rounded-full border p-1" style={{ borderColor: "var(--line)" }}>
            {(
              [
                ["default", "По умолчанию"],
                ["asc", "Дешевле ↑"],
                ["desc", "Дороже ↓"],
              ] as [Sort, string][]
            ).map(([v, l]) => (
              <button
                key={v}
                onClick={() => setSort(v)}
                className="rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all"
                style={{
                  background: sort === v ? "var(--ink)" : "transparent",
                  color: sort === v ? "var(--bg)" : "var(--muted)",
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* filters */}
      <div className="mt-8 flex flex-wrap gap-2 border-y py-4" style={{ borderColor: "var(--line)" }}>
        {FILTERS.map((f) => {
          const active = filter === f;
          const count = f === "Все объекты" ? PRODUCTS.length : PRODUCTS.filter((p) => p.rooms.includes(f)).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="group flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300"
              style={{
                borderColor: active ? "var(--ink)" : "var(--line)",
                background: active ? "var(--ink)" : "transparent",
                color: active ? "var(--bg)" : "var(--ink)",
              }}
            >
              {f}
              <span className="font-mono text-[10px] opacity-60">{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      {/* grid */}
      <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => {
            const inMood = moodboard.includes(p.id);
            const span = SPANS[PRODUCTS.indexOf(p)] ?? "md:col-span-6";
            const aspect = ASPECTS[PRODUCTS.indexOf(p)] ?? "aspect-[4/3]";
            return (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.6, delay: Math.min(i * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
                className={`cv-auto group relative overflow-hidden rounded-2xl border ${span}`}
                style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}
              >
                <div className={`relative overflow-hidden ${aspect}`} data-cursor="Смотреть" onClick={() => setQuickViewId(p.id)}>
                  <SafeImage
                    src={p.images[0]}
                    alt={p.fullName}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  {/* top row */}
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
                    <div>{p.badge && <Badge label={p.badge.label} tone={p.badge.tone} />}</div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMood(p.id);
                      }}
                      aria-label="В мудборд"
                      className="rounded-full p-2.5 backdrop-blur transition hover:scale-110"
                      style={{
                        background: inMood ? "var(--accent)" : "var(--glass)",
                        color: inMood ? "#fff" : "var(--ink)",
                        border: "1px solid var(--glass-border)",
                      }}
                    >
                      <Heart size={15} fill={inMood ? "currentColor" : "none"} />
                    </button>
                  </div>
                  {/* hover overlay: dims + actions */}
                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex items-end justify-between gap-3">
                      <div className="font-mono rounded-xl px-3.5 py-2.5 text-[10px] tracking-[0.14em] text-white" style={{ background: "rgba(15,14,12,0.55)", border: "1px solid rgba(255,255,255,0.16)" }}>
                        {p.dims.w} × {p.dims.d} × {p.dims.h} ММ
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setQuickViewId(p.id);
                          }}
                          className="flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2.5 text-[12px] font-semibold text-black backdrop-blur transition hover:bg-white"
                        >
                          <Eye size={13} /> Быстрый просмотр
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(p.id);
                          }}
                          aria-label="В корзину"
                          className="rounded-full p-2.5 text-white transition hover:scale-105"
                          style={{ background: "var(--accent)" }}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* mobile quick actions */}
                  <div className="absolute bottom-3 right-3 flex gap-2 md:hidden">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(p.id);
                      }}
                      aria-label="В корзину"
                      className="rounded-full p-3 text-white shadow-lg"
                      style={{ background: "var(--accent)" }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                {/* meta */}
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] opacity-50">{p.short} · {p.rooms[0]}</p>
                    <h3 className="font-display mt-1 text-[24px] font-medium leading-none">
                      {p.name}
                      <span className="ml-2 align-middle font-sans text-[12px] font-normal opacity-50">{p.materials.split("·")[0]}</span>
                    </h3>
                    <p className="mt-1.5 text-[12px] opacity-55">{p.materials}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[15px] font-medium">{formatPrice(p.price)}</p>
                    <p className="font-mono mt-1 text-[10px] opacity-45">арт. KR-{p.name}</p>
                  </div>
                </div>

                {/* editorial quote injected after 4th visible item */}
              </motion.article>
            );
          })}
        </AnimatePresence>

        {/* editorial quote card */}
        {filter === "Все объекты" && sort === "default" && (
          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-2xl p-8 md:col-span-12 lg:p-12"
            style={{ background: "#181614", color: "#EFECE6" }}
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-1">
                <span className="font-display text-6xl" style={{ color: "var(--accent)" }}>“</span>
              </div>
              <blockquote className="lg:col-span-7">
                <p className="font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-light leading-[1.15]">
                  Мы не делаем мебель «в стиле». Мы делаем <em className="display-italic">тишину</em>, на которую можно сесть, —
                  и камень, который хочется гладить ладонью.
                </p>
                <footer className="font-mono mt-4 text-[11px] uppercase tracking-[0.24em] text-[#8b857a]">
                  Марко Велли · основатель ателье · Милан
                </footer>
              </blockquote>
              <div className="lg:col-span-4">
                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  {[
                    ["412", "изделий в год"],
                    ["48 ч", "ручной шлифовки"],
                    ["0 %", "синтетического шпона"],
                  ].map(([n, l]) => (
                    <div key={l}>
                      <div className="font-display text-3xl font-light">{n}</div>
                      <div className="font-mono mt-1 text-[9px] uppercase tracking-[0.18em] text-[#8b857a]">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </motion.div>
    </section>
  );
}
