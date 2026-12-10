import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { formatPrice, type Product } from "../data/products";

const FALLBACKS = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
];

export function SafeImage({
  src,
  alt,
  className = "",
  eager = false,
  grade = true,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  grade?: boolean;
}) {
  const [s, setS] = useState(src);
  const [fb, setFb] = useState(0);
  useEffect(() => {
    setS(src);
    setFb(0);
  }, [src]);
  return (
    <img
      src={s}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (fb < FALLBACKS.length) {
          setS(FALLBACKS[fb]);
          setFb(fb + 1);
        }
      }}
      className={`${grade ? "img-grade" : ""} ${className}`}
      draggable={false}
    />
  );
}

export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  return (
    <motion.div
      style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="no-theme-trans"
    >
      {children}
    </motion.div>
  );
}

export function AnimatedPrice({ value, className = "" }: { value: number; className?: string }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const from = prev.current;
    const to = value;
    if (from === to) return;
    const start = performance.now();
    const dur = 650;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else prev.current = to;
    };
    raf = requestAnimationFrame(tick);
    prev.current = to;
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={className}>{formatPrice(display)}</span>;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  sub,
  align = "left",
  dark = false,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-3xl`}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-3"
        style={{ justifyContent: align === "center" ? "center" : "flex-start" }}
      >
        <span className="font-mono text-[11px] tracking-[0.2em]" style={{ color: "var(--accent)" }}>
          {index}
        </span>
        <span className="h-px w-10" style={{ background: "var(--line-strong)" }} />
        <span
          className="font-mono text-[11px] uppercase tracking-[0.24em]"
          style={{ color: dark ? "#A39E92" : "var(--muted)" }}
        >
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="font-display mt-5 text-balance text-[clamp(2.1rem,4.6vw,3.8rem)] font-light leading-[1.02]"
        style={{ color: dark ? "#EFECE6" : "var(--ink)" }}
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-4 max-w-xl text-[15px] leading-relaxed"
          style={{ color: dark ? "#B8B2A4" : "var(--muted)", marginInline: align === "center" ? "auto" : undefined }}
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}

/* ---------- BLUEPRINT ---------- */

function HumanSilhouette({ x, baseY, hPx }: { x: number; baseY: number; hPx: number }) {
  // 175 cm human, minimal translucent silhouette
  const s = hPx / 175;
  const headR = 11 * s;
  const headCy = baseY - hPx + headR + 2;
  const shoulderY = headCy + headR + 10 * s;
  const hipY = baseY - 82 * s;
  return (
    <g opacity={0.5}>
      <circle cx={x} cy={headCy} r={headR} fill="currentColor" opacity={0.14} stroke="currentColor" strokeWidth={1} />
      <path
        d={`M ${x} ${shoulderY}
            C ${x - 14 * s} ${shoulderY + 6 * s}, ${x - 13 * s} ${hipY - 10 * s}, ${x - 9 * s} ${hipY}
            L ${x - 10 * s} ${baseY}
            M ${x} ${shoulderY}
            C ${x + 14 * s} ${shoulderY + 6 * s}, ${x + 13 * s} ${hipY - 10 * s}, ${x + 9 * s} ${hipY}
            L ${x + 10 * s} ${baseY}
            M ${x - 2 * s} ${shoulderY} L ${x - 2 * s} ${hipY}
            M ${x + 2 * s} ${shoulderY} L ${x + 2 * s} ${hipY}`}
        stroke="currentColor"
        strokeWidth={1.1}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${x - 13 * s} ${shoulderY + 4 * s} L ${x - 16 * s} ${hipY - 6 * s} M ${x + 13 * s} ${shoulderY + 4 * s} L ${x + 16 * s} ${hipY - 6 * s}`}
        stroke="currentColor"
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      <line x1={x - 18 * s} y1={baseY} x2={x + 18 * s} y2={baseY} stroke="currentColor" strokeWidth={1} opacity={0.5} />
      <text x={x} y={baseY + 14} textAnchor="middle" fontSize={8} fill="currentColor" opacity={0.7} fontFamily="JetBrains Mono">
        1750
      </text>
    </g>
  );
}

function DimensionH({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g stroke="currentColor" opacity={0.75}>
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} strokeWidth={1} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} strokeWidth={1} />
      <line x1={x1} y1={y} x2={x2} y2={y} strokeWidth={1} />
      <rect x={(x1 + x2) / 2 - 30} y={y - 9} width={60} height={16} fill="var(--bg-card)" stroke="none" opacity={0.9} />
      <text x={(x1 + x2) / 2} y={y + 3.5} textAnchor="middle" fontSize={9.5} fill="currentColor" fontFamily="JetBrains Mono" stroke="none">
        {label}
      </text>
    </g>
  );
}

function DimensionV({ y1, y2, x, label }: { y1: number; y2: number; x: number; label: string }) {
  return (
    <g stroke="currentColor" opacity={0.75}>
      <line x1={x - 4} y1={y1} x2={x + 4} y2={y1} strokeWidth={1} />
      <line x1={x - 4} y1={y2} x2={x + 4} y2={y2} strokeWidth={1} />
      <line x1={x} y1={y1} x2={x} y2={y2} strokeWidth={1} />
      <text x={x - 8} y={(y1 + y2) / 2} textAnchor="middle" fontSize={9.5} fill="currentColor" fontFamily="JetBrains Mono" stroke="none" transform={`rotate(-90 ${x - 8} ${(y1 + y2) / 2})`}>
        {label}
      </text>
    </g>
  );
}

export function Blueprint({ product }: { product: Product }) {
  const { w, d, h, seatH } = product.dims;
  // front view box
  const FW = 300;
  const scale = FW / w; // px per mm
  const FH = h * scale;
  const fx = 90;
  const baseY = 300;
  const fy = baseY - FH;
  const fw = FW;
  // side view
  const SW = Math.max(56, d * scale);
  const sx = 430;
  const sy = baseY - FH;
  // human (175 cm) — capped so tall drawings stay readable
  const humanH = 1750 * scale;
  const humanCapped = humanH > 235;
  const humanDrawH = Math.min(humanH, 235);
  const humanX = fx + fw + 38;

  const renderFront = () => {
    const strokeW = 1.4;
    switch (product.type) {
      case "sofa":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <rect x={fx} y={fy + FH * 0.3} width={fw} height={FH * 0.52} rx={3} fill="currentColor" opacity={0.06} />
            <rect x={fx + 8} y={fy} width={fw - 16} height={FH * 0.36} rx={10} fill="currentColor" opacity={0.05} />
            <line x1={fx + fw / 3} y1={fy + 4} x2={fx + fw / 3} y2={fy + FH * 0.32} opacity={0.4} />
            <line x1={fx + (2 * fw) / 3} y1={fy + 4} x2={fx + (2 * fw) / 3} y2={fy + FH * 0.32} opacity={0.4} />
            <line x1={fx} y1={fy + FH * 0.55} x2={fx + fw} y2={fy + FH * 0.55} opacity={0.4} />
            <rect x={fx + 10} y={baseY - 10} width={14} height={10} fill="currentColor" opacity={0.15} />
            <rect x={fx + fw - 24} y={baseY - 10} width={14} height={10} fill="currentColor" opacity={0.15} />
            <line x1={fx - 14} y1={baseY} x2={fx + fw + 14} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
      case "chair":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <path d={`M ${fx + 10} ${baseY - 4} L ${fx + 6} ${fy + 10} Q ${fx + 4} ${fy} ${fx + 16} ${fy} L ${fx + fw - 16} ${fy} Q ${fx + fw - 4} ${fy} ${fx + fw - 6} ${fy + 10} L ${fx + fw - 10} ${baseY - 4}`} fill="currentColor" opacity={0.05} />
            <rect x={fx + 18} y={fy + FH * 0.48} width={fw - 36} height={FH * 0.22} rx={6} fill="currentColor" opacity={0.08} />
            <line x1={fx + 22} y1={baseY - 4} x2={fx + 14} y2={baseY} />
            <line x1={fx + fw - 22} y1={baseY - 4} x2={fx + fw - 14} y2={baseY} />
            <line x1={fx - 14} y1={baseY} x2={fx + fw + 14} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
      case "table":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <rect x={fx} y={fy} width={fw} height={10} fill="currentColor" opacity={0.12} />
            <rect x={fx + 18} y={fy + 10} width={26} height={FH - 10} fill="currentColor" opacity={0.06} />
            <rect x={fx + fw - 44} y={fy + 10} width={26} height={FH - 10} fill="currentColor" opacity={0.06} />
            <line x1={fx - 14} y1={baseY} x2={fx + fw + 14} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
      case "coffee":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <rect x={fx} y={fy} width={fw} height={8} fill="currentColor" opacity={0.12} />
            <rect x={fx + 8} y={fy + 8} width={fw - 16} height={FH - 14} rx={2} fill="currentColor" opacity={0.05} />
            <line x1={fx + 8} y1={fy + FH * 0.55} x2={fx + fw - 8} y2={fy + FH * 0.55} opacity={0.35} strokeDasharray="4 3" />
            <line x1={fx - 14} y1={baseY} x2={fx + fw + 14} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
      case "bed":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <rect x={fx} y={fy} width={fw} height={FH * 0.5} rx={4} fill="currentColor" opacity={0.05} />
            <rect x={fx} y={fy + FH * 0.5} width={fw} height={FH * 0.3} fill="currentColor" opacity={0.07} />
            <line x1={fx + 30} y1={fy + FH * 0.22} x2={fx + fw - 30} y2={fy + FH * 0.22} opacity={0.35} />
            <rect x={fx + fw / 2 - 40} y={baseY - 6} width={80} height={6} fill="currentColor" opacity={0.2} stroke="none" />
            <line x1={fx - 14} y1={baseY} x2={fx + fw + 14} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
      case "lamp":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <ellipse cx={fx + fw / 2} cy={baseY - 3} rx={34} ry={5} fill="currentColor" opacity={0.1} />
            <line x1={fx + fw / 2} y1={baseY - 6} x2={fx + fw / 2} y2={fy + 26} />
            <path d={`M ${fx + fw / 2} ${fy + 26} Q ${fx + fw / 2} ${fy} ${fx + fw / 2 + 52} ${fy + 8}`} />
            <rect x={fx + fw / 2 + 34} y={fy + 8} width={36} height={22} rx={11} fill="currentColor" opacity={0.12} />
            <line x1={fx + fw / 2 - 60} y1={baseY} x2={fx + fw / 2 + 90} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
      case "console":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <rect x={fx} y={fy} width={fw} height={9} fill="currentColor" opacity={0.14} />
            <rect x={fx + 6} y={fy + 9} width={fw - 12} height={FH - 16} fill="currentColor" opacity={0.05} />
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1={fx + 14 + i * ((fw - 28) / 11)} y1={fy + 14} x2={fx + 14 + i * ((fw - 28) / 11)} y2={baseY - 8} opacity={0.3} strokeWidth={1} />
            ))}
            <line x1={fx - 14} y1={baseY} x2={fx + fw + 14} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
      case "pouf":
        return (
          <g stroke="currentColor" strokeWidth={strokeW} fill="none">
            <path d={`M ${fx + 14} ${baseY} C ${fx} ${baseY - FH} ${fx + 40} ${fy} ${fx + fw / 2} ${fy} C ${fx + fw - 40} ${fy} ${fx + fw} ${baseY - FH} ${fx + fw - 14} ${baseY} Z`} fill="currentColor" opacity={0.06} />
            <path d={`M ${fx + 60} ${fy + 12} Q ${fx + fw / 2} ${fy + 26} ${fx + fw - 60} ${fy + 12}`} opacity={0.3} strokeDasharray="4 3" />
            <line x1={fx - 14} y1={baseY} x2={fx + fw + 14} y2={baseY} strokeWidth={1} opacity={0.6} />
          </g>
        );
    }
  };

  const renderSide = () => {
    const strokeW = 1.3;
    if (product.type === "lamp") {
      return (
        <g stroke="currentColor" strokeWidth={strokeW} fill="none" opacity={0.9}>
          <ellipse cx={sx + SW / 2} cy={baseY - 3} rx={20} ry={4} fill="currentColor" opacity={0.1} />
          <line x1={sx + SW / 2} y1={baseY - 6} x2={sx + SW / 2} y2={sy + 30} />
          <circle cx={sx + SW / 2} cy={sy + 18} r={12} fill="currentColor" opacity={0.12} />
        </g>
      );
    }
    if (product.type === "table" || product.type === "coffee") {
      return (
        <g stroke="currentColor" strokeWidth={strokeW} fill="none" opacity={0.9}>
          <rect x={sx} y={sy} width={SW} height={8} fill="currentColor" opacity={0.12} />
          <rect x={sx + 6} y={sy + 8} width={SW - 12} height={FH - 8} fill="currentColor" opacity={0.05} />
        </g>
      );
    }
    return (
      <g stroke="currentColor" strokeWidth={strokeW} fill="none" opacity={0.9}>
        <rect x={sx} y={sy + FH * 0.25} width={SW} height={FH * 0.55} rx={6} fill="currentColor" opacity={0.05} />
        <rect x={sx} y={sy} width={SW * 0.45} height={FH * 0.5} rx={4} fill="currentColor" opacity={0.05} />
        <line x1={sx} y1={sy + FH * 0.55} x2={sx + SW} y2={sy + FH * 0.55} opacity={0.4} />
        <line x1={sx} y1={baseY} x2={sx + SW} y2={baseY} strokeWidth={1} opacity={0.6} />
      </g>
    );
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: "var(--line)", background: "var(--bg-card)", color: "var(--ink)" }}>
      <svg viewBox="0 0 620 360" className="block h-auto w-full">
        <defs>
          <pattern id={`grid-${product.id}`} width={16} height={16} patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeOpacity={0.09} strokeWidth={0.7} />
          </pattern>
          <pattern id={`gridL-${product.id}`} width={80} height={80} patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeOpacity={0.16} strokeWidth={0.8} />
          </pattern>
        </defs>
        <rect width={620} height={360} fill={`url(#grid-${product.id})`} />
        <rect width={620} height={360} fill={`url(#gridL-${product.id})`} />
        {/* titles */}
        <text x={fx} y={34} fontSize={10} letterSpacing={2} fill="currentColor" opacity={0.65} fontFamily="JetBrains Mono">ВИД СПЕРЕДИ — М 1:20</text>
        <text x={sx} y={34} fontSize={10} letterSpacing={2} fill="currentColor" opacity={0.65} fontFamily="JetBrains Mono">ВИД СБОКУ</text>
        <text x={560} y={34} fontSize={10} letterSpacing={1.5} fill="currentColor" opacity={0.5} fontFamily="JetBrains Mono" textAnchor="end">KÓRA / {product.name}</text>

        {renderFront()}
        {renderSide()}

        {/* human */}
        <HumanSilhouette x={humanX} baseY={baseY} hPx={humanDrawH} />
        {humanCapped && (
          <text x={humanX} y={52} textAnchor="middle" fontSize={8} fill="currentColor" opacity={0.45} fontFamily="JetBrains Mono">
            * не в масштабе
          </text>
        )}
        {/* dimensions front */}
        <DimensionH x1={fx} x2={fx + fw} y={baseY + 32} label={`${w}`} />
        <DimensionV y1={fy} y2={baseY} x={fx - 26} label={`${h}`} />
        {/* depth on side */}
        <DimensionH x1={sx} x2={sx + SW} y={baseY + 32} label={`${d}`} />
        {/* seat height */}
        {seatH && (
          <g stroke="var(--accent)" opacity={0.9}>
            <line x1={fx + fw + 6} y1={baseY - seatH * scale} x2={humanX - 22} y2={baseY - seatH * scale} strokeDasharray="4 3" strokeWidth={1} />
            <text x={fx + fw + 10} y={baseY - seatH * scale - 5} fontSize={9} fill="var(--accent)" fontFamily="JetBrains Mono" stroke="none">
              посадка {seatH}
            </text>
          </g>
        )}
        {/* coord footer */}
        <text x={24} y={348} fontSize={9} fill="currentColor" opacity={0.45} fontFamily="JetBrains Mono">
          Ш {w} × Г {d} × В {h} мм · {product.dims.weight} кг · допуск ±5 мм
        </text>
        <text x={596} y={348} fontSize={9} fill="currentColor" opacity={0.45} fontFamily="JetBrains Mono" textAnchor="end">
          лист 01 / 02 · масштаб человека 175 см
        </text>
      </svg>
    </div>
  );
}
