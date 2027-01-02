"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { Product, formatCOP } from "@/data/products";
import { flyToCart, stockOf, useStore } from "@/lib/store";

export const fadeUp = { hidden: { opacity: 0, y: 36 }, show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const } }) };
export function Reveal({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return <motion.div className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} custom={i}>{children}</motion.div>;
}
export function SectionTitle({ kicker, title, href }: { kicker?: string; title: string; href?: string }) {
  return <Reveal><div className="section-head"><div>{kicker && <p className="kicker">{kicker}</p>}<h2>{title}</h2></div>
    {href && <Link className="view-all" href={href}>Ver todo →</Link>}</div></Reveal>;
}
/** Model photo (Goraya's face, public/models). Variants reuse the shot;
    hover zoom is handled in CSS. */
export function ProductArt({ p, tall, variant = 0 }: { p: Product; tall?: boolean; variant?: number }) {
  const src = variant === 1 ? p.imageAlt
    : variant === 2 ? p.image
    : p.image;
  return (
    <div className={`art ${tall ? "art-tall" : ""}`}
      style={{ background: `linear-gradient(150deg,hsl(${p.hue} 45% 82%),hsl(${p.hue} 55% 58%))` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="art-img" src={src} alt={p.name} loading="lazy" />
      {p.weight && <span className="art-weight">{p.weight}</span>}
    </div>
  );
}
export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const { addToCart, wishlist, toggleWish, setQuickView } = useStore();
  const wished = wishlist.includes(p.id);
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const stock = stockOf(p);
  return (
    <motion.article className="card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} custom={i % 4} whileHover={{ y: -6 }}>
      <div className="card-media-wrap">
      <Link href={`/producto/${p.slug}`} className="card-media">
        <div className="card-art-a"><ProductArt p={p} /></div>
        <div className="card-art-b"><ProductArt p={p} variant={1} /></div>
        <span className="badge-stack">
          {stock === 0 ? <span className="badge badge-out">AGOTADO</span>
            : p.isNew ? <span className="badge badge-new">NUEVO</span>
            : p.tag ? <span className="badge">{p.tag}</span> : null}
          {stock > 0 && stock <= 3 && <span className="badge badge-low">¡SOLO {stock}!</span>}
        </span>
        {off > 0 && stock > 0 && <span className="badge badge-off">-{off}%</span>}
      </Link>
      <button className="quick-view-btn" onClick={() => setQuickView(p)}>👁 Vista rápida</button>
      <button className={`wish ${wished ? "wish-on" : ""}`} aria-label={wished ? "Quitar de favoritos" : "Agregar a favoritos"} aria-pressed={wished} onClick={() => toggleWish(p.id)}>{wished ? "♥" : "♡"}</button>
      </div>
      <div className="card-body">
        <p className="sizes">{p.sizes.join("  ")}</p>
        <Link href={`/producto/${p.slug}`}><h3>{p.name}</h3></Link>
        <p className="color-dots" aria-hidden>{[p.hue, (p.hue + 55) % 360, (p.hue + 140) % 360].map((h) => (
          <span key={h} style={{ background: `hsl(${h} 45% 42%)` }} />))}<em>+3 colores</em></p>
        <p className="stars">{"★".repeat(Math.round(p.rating))}<span> {p.rating.toFixed(1)} ({p.reviews})</span></p>
        <p className="price">{formatCOP(p.price)} {p.compareAt && <s>{formatCOP(p.compareAt)}</s>}</p>
        {stock === 0
          ? <button className="btn btn-ghost btn-block quick-add" onClick={() => setQuickView(p)}>Avísame</button>
          : <button className="btn btn-dark btn-block quick-add" onClick={(e) => { flyToCart(e, p.image); addToCart(p, p.sizes.includes("M") ? "M" : p.sizes[0]); }}>Agregar<span className="hide-sm">&nbsp;al carrito</span></button>}
      </div>
    </motion.article>
  );
}
export function ProductGrid({ items }: { items: Product[] }) {
  return <div className="grid">{items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>;
}
export function Marquee({ items, dark }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return <div className={`marquee ${dark ? "marquee-dark" : ""}`} aria-hidden><div className="marquee-track">
    {row.map((t, i) => <span key={i}>{t} ✦</span>)}</div></div>;
}
export function PageHero({ title, sub, hue = 220 }: { title: string; sub?: string; hue?: number }) {
  return <section className="page-hero" style={{ background: `linear-gradient(120deg,hsl(${hue} 50% 16%),hsl(${(hue + 50) % 360} 55% 30%))` }}>
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
      <h1>{title}</h1>{sub && <p>{sub}</p>}</motion.div></section>;
}
