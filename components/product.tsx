"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";
import { Product, PRODUCTS, formatCOP } from "@/data/products";
import { flyToCart, stockOf, useStore } from "@/lib/store";
import { ProductArt, ProductGrid, Reveal, SectionTitle } from "./ui";
import { RecentlyViewed } from "./wow";
interface Review { name: string; stars: number; text: string }
export function ProductView({ p }: { p: Product }) {
  const { addToCart, wishlist, toggleWish, markViewed, setSizeGuideOpen } = useStore();
  useEffect(() => { markViewed(p.id); }, [p.id, markViewed]);
  const stock = stockOf(p);
  const [size, setSize] = useState(p.sizes.includes("M") ? "M" : p.sizes[0]);
  const [qty, setQty] = useState(1); const [view, setView] = useState(0);
  const [reviews, setReviews] = useState<Review[]>([
    { name: "Camila T.", stars: 5, text: "La calidad superó mis expectativas, la tela es gruesa y el corte perfecto." },
    { name: "Juan D.", stars: 5, text: "Llegó rápido y se siente premium. Recomendado total." },
  ]);
  const [rName, setRName] = useState(""); const [rText, setRText] = useState(""); const [rStars, setRStars] = useState(5);
  const [sent, setSent] = useState(false);
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const submitReview = (e: FormEvent) => { e.preventDefault();
    if (rName.trim() && rText.trim()) { setReviews([{ name: rName, stars: rStars, text: rText }, ...reviews]); setSent(true); setRName(""); setRText(""); } };
  return <>
    <section className="wrap product-layout">
      <motion.div className="product-media" initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}>
        <motion.div className="zoom-wrap" key={view} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5 }} whileHover={{ scale: 1.06 }}>
          <ProductArt p={p} tall variant={view} /></motion.div>
        <div className="thumbs">{[0, 1, 2].map((v) => (
          <button key={v} className={`thumb ${view === v ? "thumb-on" : ""}`} onClick={() => setView(v)} aria-label={`Vista ${v + 1}`}>
            <ProductArt p={p} variant={v} /></button>))}</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .1 }}>
        <p className="kicker">{p.category} {p.tag ? `· ${p.tag}` : ""}</p>
        <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>{p.name}</h1>
        <p className="stars" style={{ margin: "10px 0" }}>{"★".repeat(Math.round(p.rating))}<span> {p.rating.toFixed(1)} · {p.reviews} reseñas</span></p>
        <p className="price" style={{ fontSize: "1.6rem" }}>{formatCOP(p.price)} {p.compareAt && <s>{formatCOP(p.compareAt)}</s>}</p>
        <p style={{ color: "var(--muted)" }}>{p.description}</p>
        <p className={stock === 0 ? "stock-out" : stock <= 3 ? "stock-low" : "stock-ok"} style={{ marginTop: 14 }}>
          {stock === 0 ? "● Agotado por ahora — vuelve pronto" : stock <= 3 ? `● ¡Solo quedan ${stock} en stock!` : "● En stock, despacha en 24-48h"}</p>
        <p style={{ marginTop: 16 }}><b>Talla:</b> {size} · <button className="linklike" onClick={() => setSizeGuideOpen(true)}>📏 Guía de tallas</button></p>
        <div className="size-row">{p.sizes.map((s) => (
          <button key={s} className={`size-btn ${size === s ? "size-on" : ""}`} onClick={() => setSize(s)}>{s}</button>))}</div>
        <div className="qty" style={{ marginBottom: 4 }}>
          <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span>
          <button onClick={() => setQty(qty + 1)}>+</button></div>
        <div className="buy-row">
          <button className="btn btn-dark" disabled={stock === 0} style={stock === 0 ? { opacity: .45 } : undefined} onClick={(e) => { flyToCart(e, p.image); addToCart(p, size, qty); }}>{stock === 0 ? "Agotado" : "Agregar al carrito"}</button>
          <button className="btn btn-ghost" onClick={() => toggleWish(p.id)}>{wishlist.includes(p.id) ? "♥ En favoritos" : "♡ Favorito"}</button>
        </div>
        <div className="meta-list">
          <div><span>Gramaje</span><b>{p.weight || "—"}</b></div>
          <div><span>Envío</span><b>Gratis desde $250.000 · 2-5 días</b></div>
          <div><span>Cambios</span><b>15 días sin complicaciones</b></div>
          <div><span>Pago</span><b>Tarjeta · PSE · Nequi · Contra entrega</b></div>
        </div>
      </motion.div>
    </section>
    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Opiniones" title="Reseñas" />
      <div className="two-col">
        <div>{reviews.map((r, i) => <Reveal key={i}><div className="panel" style={{ marginBottom: 14 }}>
          <p className="stars">{"★".repeat(r.stars)}</p><p style={{ margin: "8px 0" }}>{r.text}</p><b>{r.name}</b></div></Reveal>)}</div>
        <form className="panel" onSubmit={submitReview}>
          <h3>Escribe tu reseña</h3>
          {sent && <p className="ok" style={{ marginBottom: 12 }}>¡Gracias por tu reseña!</p>}
          <div className="field"><label>Nombre</label><input value={rName} onChange={(e) => setRName(e.target.value)} required /></div>
          <div className="field"><label>Estrellas</label>
            <select value={rStars} onChange={(e) => setRStars(+e.target.value)}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} estrellas</option>)}</select></div>
          <div className="field"><label>Comentario</label><textarea rows={3} value={rText} onChange={(e) => setRText(e.target.value)} required /></div>
          <button className="btn btn-dark btn-block">Publicar reseña</button>
        </form>
      </div>
    </section>
    <RecentlyViewed excludeId={p.id} />
    <div className="sticky-buy">
      <div><b>{p.name}</b><span>{formatCOP(p.price)} · Talla {size}</span></div>
      <button className="btn btn-light" disabled={stock === 0} style={stock === 0 ? { opacity: .45 } : undefined}
        onClick={(e) => { flyToCart(e, p.image); addToCart(p, size, qty); }}>{stock === 0 ? "Agotado" : "Agregar"}</button>
    </div>
    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Completa el look" title="También te puede gustar" href={`/categoria/${p.category}`} />
      <ProductGrid items={related} />
    </section>
  </>;
}
