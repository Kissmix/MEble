import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Package, Ruler, Clock, ArrowRight, Sparkles } from "lucide-react";
import { BASES, CONFIGS, FABRICS, PRODUCTS, formatPrice } from "../data/products";
import { useStore } from "../store";
import { AnimatedPrice, SafeImage, SectionHeading } from "./primitives";

export function Atelier() {
  const { addToCart, showToast } = useStore();
  const nova = PRODUCTS[0];
  const [fabricId, setFabricId] = useState("boucle");
  const [baseId, setBaseId] = useState("oak");
  const [configId, setConfigId] = useState("straight");

  const fabric = FABRICS.find((f) => f.id === fabricId)!;
  const base = BASES.find((b) => b.id === baseId)!;
  const config = CONFIGS.find((c) => c.id === configId)!;

  const total = config.price + fabric.delta + base.delta;
  const weeks = useMemo(() => 4 + (fabric.weeks - 4) + base.weeks + config.weeks, [fabric, base, config]);

  const handleAdd = () => {
    addToCart("nova", {
      custom: {
        fabricName: fabric.name,
        fabricColor: fabric.color,
        baseName: base.name,
        baseColor: base.color,
        configName: config.name,
        unitPrice: total,
      },
    });
  };

  return (
    <section id="atelier" className="scroll-mt-20 border-y py-16 lg:py-24" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          index="02"
          eyebrow="Ателье материалов · Флагман NÓVA"
          title={
            <>
              Соберите свой <em className="display-italic" style={{ color: "var(--accent)" }}>единственный</em> диван
            </>
          }
          sub="Четыре обивки, три основания, две конфигурации — 24 характера одного дивана. Цена, срок и фактура пересчитываются мгновенно."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* visual */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-2xl border"
              style={{ borderColor: "var(--line)", background: "var(--bg-card)", boxShadow: "var(--shadow)" }}
            >
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9]">
                <SafeImage src={nova.images[1]} alt="Диван NÓVA — конфигуратор" className="absolute inset-0 h-full w-full object-cover" />
                {/* fabric tint overlay */}
                <div
                  className="absolute inset-0 transition-all duration-700"
                  style={{
                    background: `linear-gradient(160deg, ${fabric.color}55 0%, transparent 55%), linear-gradient(0deg, rgba(0,0,0,0.28), transparent 55%)`,
                    mixBlendMode: "multiply",
                  }}
                />
                <div
                  className="absolute inset-0 transition-all duration-700"
                  style={{ boxShadow: `inset 0 0 140px 30px ${fabric.color}44` }}
                />
                {/* config badge */}
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="font-mono rounded-full px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-white" style={{ background: "rgba(15,14,12,0.55)", border: "1px solid rgba(255,255,255,0.18)" }}>
                    {config.name}
                  </span>
                  <span className="font-mono hidden rounded-full px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-white sm:inline" style={{ background: "rgba(15,14,12,0.55)", border: "1px solid rgba(255,255,255,0.18)" }}>
                    {base.name}
                  </span>
                </div>
                {/* macro texture window */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:right-auto">
                  <motion.div
                    key={fabric.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3 rounded-2xl border p-2.5 pr-5"
                    style={{ background: "var(--glass)", borderColor: "var(--glass-border)" }}
                  >
                    <div className="relative h-[72px] w-[72px] overflow-hidden rounded-xl">
                      <SafeImage src={fabric.texture} alt={fabric.name} className="h-full w-full scale-150 object-cover" />
                      <div className="absolute inset-0 transition-colors duration-500" style={{ background: fabric.color, opacity: 0.22 }} />
                      <div className="absolute inset-0 rounded-xl" style={{ boxShadow: "inset 0 0 20px rgba(0,0,0,0.25)" }} />
                    </div>
                    <div>
                      <p className="font-mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.22em] opacity-60">
                        <Sparkles size={10} /> Макро ×8
                      </p>
                      <p className="mt-0.5 text-[14px] font-semibold">{fabric.name}</p>
                      <p className="text-[11px] opacity-60">{fabric.desc}</p>
                    </div>
                  </motion.div>
                </div>
                {/* base chip */}
                <div className="absolute bottom-4 right-4 hidden items-center gap-2.5 rounded-2xl border px-4 py-3 sm:flex" style={{ background: "var(--glass)", borderColor: "var(--glass-border)" }}>
                  <span className="h-8 w-8 rounded-full border" style={{ background: base.color, borderColor: "var(--line-strong)" }} />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] opacity-60">Основание</p>
                    <p className="text-[13px] font-semibold">{base.name}</p>
                  </div>
                </div>
              </div>
              {/* bottom strip: dims */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t px-6 py-4" style={{ borderColor: "var(--line)" }}>
                <span className="font-mono flex items-center gap-2 text-[11px] tracking-[0.14em] opacity-70">
                  <Ruler size={13} /> {config.id === "straight" ? "3100 × 1100 × 740 мм" : "3400 × 2400 × 740 мм"}
                </span>
                <span className="font-mono flex items-center gap-2 text-[11px] tracking-[0.14em] opacity-70">
                  <Clock size={13} /> Изготовление — {weeks} {weeks === 1 ? "неделя" : weeks < 5 ? "недели" : "недель"}
                </span>
                <span className="font-mono ml-auto hidden items-center gap-2 text-[11px] tracking-[0.14em] sm:flex" style={{ color: "var(--moss)" }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--moss)" }} /> Эко-паспорт · FSC
                </span>
              </div>
            </motion.div>
          </div>

          {/* controls */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-2xl border p-6 sm:p-8 lg:col-span-5"
            style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}
          >
            {/* config */}
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] opacity-60">01 · Конфигурация</p>
            <div className="mt-3 grid gap-2">
              {CONFIGS.map((c) => {
                const active = configId === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setConfigId(c.id)}
                    className="flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-300"
                    style={{
                      borderColor: active ? "var(--accent)" : "var(--line)",
                      background: active ? "var(--accent-soft)" : "transparent",
                    }}
                  >
                    <div>
                      <p className="text-[14px] font-semibold">{c.name}</p>
                      <p className="font-mono mt-0.5 text-[11px] opacity-60">{c.desc}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[13px] font-medium">{formatPrice(c.price)}</p>
                      {active && <Check size={14} className="ml-auto mt-1" style={{ color: "var(--accent)" }} />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* fabric */}
            <p className="font-mono mt-6 text-[10px] uppercase tracking-[0.26em] opacity-60">02 · Обивка</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {FABRICS.map((f) => {
                const active = fabricId === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFabricId(f.id)}
                    className="group rounded-xl border p-3 text-left transition-all duration-300"
                    style={{
                      borderColor: active ? "var(--accent)" : "var(--line)",
                      background: active ? "var(--accent-soft)" : "transparent",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-9 w-9 shrink-0 rounded-full border-2 transition-transform group-hover:scale-110"
                        style={{ background: f.color, borderColor: active ? "var(--accent)" : "var(--line-strong)" }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-semibold leading-tight">{f.name}</p>
                        <p className="font-mono mt-0.5 text-[10.5px] opacity-60">
                          {f.delta === 0 ? "включено" : `+${formatPrice(f.delta)}`}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* base */}
            <p className="font-mono mt-6 text-[10px] uppercase tracking-[0.26em] opacity-60">03 · Основание</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {BASES.map((b) => {
                const active = baseId === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => setBaseId(b.id)}
                    className="rounded-xl border p-3 text-center transition-all duration-300"
                    style={{
                      borderColor: active ? "var(--accent)" : "var(--line)",
                      background: active ? "var(--accent-soft)" : "transparent",
                    }}
                  >
                    <span className="mx-auto block h-8 w-8 rounded-full border-2" style={{ background: b.color, borderColor: active ? "var(--accent)" : "var(--line-strong)" }} />
                    <p className="mt-2 text-[11.5px] font-semibold leading-tight">{b.name}</p>
                    <p className="font-mono mt-0.5 text-[10px] opacity-60">{b.delta === 0 ? "+0 ₽" : `+${formatPrice(b.delta)}`}</p>
                  </button>
                );
              })}
            </div>

            {/* total */}
            <div className="mt-6 rounded-xl p-5" style={{ background: "var(--ink)", color: "var(--bg)" }}>
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] opacity-60">Итого за кастом</p>
                  <AnimatedPrice value={total} className="font-mono mt-1 block text-[26px] font-medium" />
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">Срок</p>
                  <p className="font-mono mt-1 text-[15px]">{weeks} нед.</p>
                </div>
              </div>
              <button
                onClick={handleAdd}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold text-white transition hover:brightness-110"
                style={{ background: "var(--accent)" }}
                data-cursor="В корзину"
              >
                Добавить кастомную версию <ArrowRight size={15} />
              </button>
              <button
                onClick={() => {
                  document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" });
                  showToast("Выберите до 5 образцов — привезём бесплатно");
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 text-[12.5px] opacity-70 transition hover:opacity-100"
              >
                <Package size={14} /> Заказать бесплатный бокс с образцами тканей домой
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
