"use client";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Category, PRODUCTS, formatCOP, px } from "@/data/products";
import { flyToCart, productOf, stockOf, useStore } from "@/lib/store";
import { ProductArt, ProductGrid, Reveal, SectionTitle } from "./ui";

/* ---------- Quick view modal ---------- */
export function QuickView() {
  const { quickView: p, setQuickView, addToCart, wishlist, toggleWish, setSizeGuideOpen } = useStore();
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  useEffect(() => { if (p) { setSize(p.sizes.includes("M") ? "M" : p.sizes[0]); setQty(1); } }, [p]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setQuickView(null);
    window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc);
  }, [setQuickView]);
  const stock = p ? stockOf(p) : 0;
  return <AnimatePresence>{p && <>
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQuickView(null)} />
    <div className="modal-wrap" role="dialog" aria-modal="true" aria-label={`Vista rápida de ${p.name}`}>
      <motion.div className="modal quickview"
        initial={{ opacity: 0, y: 44, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: .97 }}
        transition={{ type: "spring", damping: 26, stiffness: 300 }}>
        <button className="modal-x" aria-label="Cerrar" onClick={() => setQuickView(null)}>✕</button>
        <div className="qv-media"><ProductArt p={p} tall />
          {p.compareAt && <span className="badge badge-off">-{Math.round((1 - p.price / p.compareAt) * 100)}%</span>}</div>
        <div className="qv-body">
          <p className="kicker">{p.category}{p.tag ? ` · ${p.tag}` : ""}</p>
          <h3 className="qv-title">{p.name}</h3>
          <p className="stars">{"★".repeat(Math.round(p.rating))}<span> {p.rating.toFixed(1)} · {p.reviews} reseñas</span></p>
          <p className="price" style={{ fontSize: "1.45rem" }}>{formatCOP(p.price)} {p.compareAt && <s>{formatCOP(p.compareAt)}</s>}</p>
          <p className={stock === 0 ? "stock-out" : stock <= 3 ? "stock-low" : "stock-ok"}>
            {stock === 0 ? "● Agotado por ahora" : stock <= 3 ? `● ¡Solo quedan ${stock}!` : "● En stock, listo para enviar"}</p>
          <p className="qv-size-head"><b>Talla:</b> {size}
            <button className="linklike" onClick={() => setSizeGuideOpen(true)}>Guía de tallas</button></p>
          <div className="size-row">{p.sizes.map((s) => (
            <button key={s} className={`size-btn ${size === s ? "size-on" : ""}`} onClick={() => setSize(s)}>{s}</button>))}</div>
          <div className="buy-row" style={{ margin: "6px 0 14px" }}>
            <div className="qty" style={{ marginTop: 0 }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button></div>
            <button className="btn btn-dark" disabled={stock === 0} style={stock === 0 ? { opacity: .45 } : undefined}
              onClick={(e) => { flyToCart(e, p.image); addToCart(p, size, qty); }}>{stock === 0 ? "Agotado" : "Agregar al carrito"}</button>
            <button className="btn btn-ghost" aria-label="Favorito" onClick={() => toggleWish(p.id)}>
              {wishlist.includes(p.id) ? "♥" : "♡"}</button>
          </div>
          <p className="qv-meta">🚚 Envío gratis desde $250.000 · ↩️ 15 días para cambios · 🔒 Pago seguro</p>
          <Link className="view-all" href={`/producto/${p.slug}`} onClick={() => setQuickView(null)}>Ver detalle completo →</Link>
        </div>
      </motion.div>
    </div></>}</AnimatePresence>;
}

/* ---------- Size guide modal ---------- */
export function SizeGuideModal() {
  const { sizeGuideOpen, setSizeGuideOpen } = useStore();
  return <AnimatePresence>{sizeGuideOpen && <>
    <motion.div className="overlay" style={{ zIndex: 110 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSizeGuideOpen(false)} />
    <div className="modal-wrap" style={{ zIndex: 115 }} role="dialog" aria-modal="true" aria-label="Guía de tallas">
      <motion.div className="modal sizeguide"
        initial={{ opacity: 0, y: 40, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24 }}
        transition={{ type: "spring", damping: 26, stiffness: 300 }}>
        <button className="modal-x" aria-label="Cerrar" onClick={() => setSizeGuideOpen(false)}>✕</button>
        <p className="kicker">Corte relajado</p><h3 className="qv-title">Guía de tallas</h3>
        <p style={{ color: "var(--muted)", margin: "8px 0 18px" }}>Nuestras prendas son oversize: si estás entre dos tallas, elige la menor.</p>
        <table><thead><tr><th>Talla</th><th>Pecho (cm)</th><th>Largo (cm)</th><th>Hombro (cm)</th></tr></thead>
          <tbody>{[["S", "104", "68", "46"], ["M", "110", "70", "48"], ["L", "116", "72", "50"], ["XL", "122", "74", "52"]]
            .map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody></table>
        <Link className="view-all" href="/guia-tallas" onClick={() => setSizeGuideOpen(false)} style={{ display: "inline-block", marginTop: 18 }}>
          Ver guía completa →</Link>
      </motion.div>
    </div></>}</AnimatePresence>;
}

/* ---------- Sale countdown (ends at local midnight) ---------- */
export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => { const n = new Date(); const end = new Date(n); end.setHours(23, 59, 59, 999); setLeft(Math.max(0, end.getTime() - n.getTime())); };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);
  const s = Math.floor((left ?? 0) / 1000);
  const cells: [string, number][] = [["Horas", Math.floor(s / 3600)], ["Min", Math.floor(s / 60) % 60], ["Seg", s % 60]];
  return <div className="countdown" aria-label="Tiempo restante de la oferta">
    {cells.map(([label, v]) => (
      <div className="cd-cell" key={label}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.b key={v} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }} transition={{ duration: .28 }}>
            {String(v).padStart(2, "0")}</motion.b>
        </AnimatePresence><span>{label}</span>
      </div>))}
  </div>;
}

export function SaleBanner() {
  return <section className="wrap"><Reveal><div className="sale-banner">
    <div><p className="kicker" style={{ color: "#ffb3c0" }}>Solo por hoy</p>
      <h2>20% OFF en todo</h2>
      <p>Usa el código <b className="promo-chip">IZAN20</b> en el checkout antes de que se acabe el día.</p>
      <Link className="btn btn-light" href="/ofertas">Comprar ofertas</Link></div>
    <Countdown />
  </div></Reveal></section>;
}

/* ---------- Animated counter ---------- */
export function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const step = (t: number) => { const k = Math.min(1, (t - start) / 1600); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span ref={ref}>{v.toFixed(decimals).replace(".", ",")}{suffix}</span>;
}

export function StatsBand() {
  const stats: [number, string, string, number][] = [
    [42, "+", "Productos heavyweight", 0], [310, "g", "Gramaje premium", 0],
    [12000, "+", "Clientes felices", 0], [4.8, "★", "Calificación promedio", 1]];
  return <section className="stats-band"><div className="wrap stats-grid">
    {stats.map(([n, suf, label, dec], i) => (
      <Reveal key={label} i={i}><div className="stat">
        <b><Counter to={n} suffix={suf} decimals={dec} /></b><span>{label}</span></div></Reveal>))}
  </div></section>;
}

/* ---------- Testimonials carousel ---------- */
const QUOTES = [
  ["La tela se siente premium de verdad, nada que ver con camisetas comunes. Ya pedí tres más.", "Santiago M.", "Bogotá"],
  ["El hoodie oversize es mi favorito: grueso, suave y el corte queda perfecto.", "Valentina R.", "Medellín"],
  ["Llegó en dos días y el cambio de talla fue rapidísimo. Atención de diez.", "Andrés P.", "Cali"],
  ["La track jacket 1980 recibe cumplidos cada vez que salgo. Calidad brutal.", "Camila T.", "Barranquilla"],
  ["Compré el pack x3 y el gramaje se nota desde que abres la caja. Repetiré seguro.", "Juan D.", "Bucaramanga"],
];
export function Testimonials() {
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx((i) => (i + 1) % QUOTES.length), 4500); return () => clearInterval(t); }, []);
  const [q, n, c] = QUOTES[idx];
  return <section className="section wrap" style={{ paddingTop: 0 }}>
    <SectionTitle kicker="Lo que dicen" title="Reseñas" />
    <Reveal><div className="testimonial">
      <p className="stars" style={{ fontSize: "1.2rem" }}>★★★★★</p>
      <AnimatePresence mode="wait">
        <motion.blockquote key={idx} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: .45 }}>
          “{q}”</motion.blockquote>
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.p key={n} className="testi-who" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <b>{n}</b> · {c} · Compra verificada ✓</motion.p>
      </AnimatePresence>
      <div className="dots">{QUOTES.map((_, i) => (
        <button key={i} aria-label={`Reseña ${i + 1}`} className={i === idx ? "dot dot-on" : "dot"} onClick={() => setIdx(i)} />))}</div>
    </div></Reveal>
  </section>;
}

/* ---------- Instagram-style gallery (original gradient art) ---------- */
export function SocialGallery() {
  const shots = ["/models/tee-black.jpg", "/models/hoodie-lilac.jpg", "/models/track-white.jpg", "/models/puffer-cream.jpg", "/models/tee-olive.jpg", "/models/windbreaker-red.jpg"];
  return <section className="section wrap" style={{ paddingTop: 0 }}>
    <SectionTitle kicker="@izan.streetwear" title="En la calle" />
    <div className="ig-grid">{shots.map((id, i) => (
      <Reveal key={id} i={i % 3}><div className="ig-tile">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg-img" src={px(id, 600)} alt="Look IZAN en la calle" loading="lazy" />
        <span className="ig-mark">IZ</span>
        <span className="ig-hover">♥ {1200 + i * 347} · Ver look</span>
      </div></Reveal>))}
    </div>
  </section>;
}


/* ---------- Ultimate: interactive Shop the Look builder ---------- */
export function ShopTheLook() {
  const { addManyToCart } = useStore();
  const groups: { label: string; category: Category }[] = [
    { label: "1 · Arriba", category: "camisetas" },
    { label: "2 · Abajo", category: "pantalones" },
    { label: "3 · Capa final", category: "jackets" },
  ];
  const options = groups.map((g) => PRODUCTS.filter((p) => p.category === g.category && stockOf(p) > 0).slice(0, 4));
  const [picked, setPicked] = useState([0, 0, 0]);
  const chosen = options.map((list, i) => list[picked[i]]).filter(Boolean);
  const total = chosen.reduce((sum, p) => sum + p.price, 0);
  const compare = chosen.reduce((sum, p) => sum + (p.compareAt || p.price), 0);
  return <section id="shop-the-look" className="section wrap ultimate-look" aria-labelledby="shop-look-title">
    <SectionTitle kicker="Ultimate · Arma tu fit" title="Shop the look" href="/tienda" />
    <div className="look-builder">
      <div className="look-builder-media">
        <AnimatePresence mode="popLayout">
          {chosen.map((p, i) => (
            <motion.img key={p.id} src={p.image} alt={p.name} loading="lazy"
              initial={{ opacity: 0, x: 36, rotate: i - 1 }} animate={{ opacity: 1, x: 0, rotate: (i - 1) * 2 }}
              exit={{ opacity: 0, x: -24 }} transition={{ duration: .45, delay: i * .05 }} />
          ))}
        </AnimatePresence>
        <span className="look-builder-tag">3 piezas · 1 look</span>
      </div>
      <div className="look-builder-panel">
        {groups.map((g, gi) => (
          <fieldset key={g.category} className="look-choice">
            <legend>{g.label}</legend>
            <div>{options[gi].map((p, i) => (
              <button key={p.id} type="button" aria-pressed={picked[gi] === i}
                className={picked[gi] === i ? "look-option look-option-on" : "look-option"}
                onClick={() => setPicked((v) => v.map((x, j) => j === gi ? i : x))}>
                <img src={p.image} alt="" loading="lazy" />
                <span>{p.name.split("–")[1]?.trim() || p.name}<b>{formatCOP(p.price)}</b></span>
              </button>))}
            </div>
          </fieldset>
        ))}
        <div className="look-total">
          <span>Total del look {compare > total && <s>{formatCOP(compare)}</s>}</span>
          <b>{formatCOP(total)}</b>
        </div>
        <p className="look-note">{total >= 250000 ? "✓ Este look ya tiene envío gratis" : `Te faltan ${formatCOP(250000 - total)} para envío gratis`} · IZAN20 aplica en checkout</p>
        <button className="btn btn-dark btn-block" onClick={(e) => { flyToCart(e, chosen[0].image); addManyToCart(chosen.map((p) => ({ p, size: p.sizes.includes("M") ? "M" : p.sizes[0] }))); }}>
          Agregar look completo
        </button>
      </div>
    </div>
  </section>;
}

/* ---------- Ultimate: fit finder ---------- */
export function FitFinder() {
  const [height, setHeight] = useState("170-180");
  const [fit, setFit] = useState("relajado");
  const [done, setDone] = useState(false);
  const size = height === "160-170" ? (fit === "oversize" ? "M" : "S")
    : height === "170-180" ? (fit === "oversize" ? "L" : "M") : (fit === "oversize" ? "XL" : "L");
  return <section id="fit-finder" className="wrap fit-finder" aria-labelledby="fit-finder-title">
    <Reveal><div className="fit-finder-card">
      <div>
        <p className="kicker">Fit Finder</p>
        <h2 id="fit-finder-title">Tu talla, sin adivinar</h2>
        <p>Dos respuestas y te recomendamos la talla ideal para el corte heavyweight IZAN.</p>
      </div>
      <div className="fit-controls">
        <label>Altura
          <select value={height} onChange={(e) => { setHeight(e.target.value); setDone(false); }}>
            <option value="160-170">160–170 cm</option><option value="170-180">170–180 cm</option><option value="180+">180+ cm</option>
          </select></label>
        <label>Fit deseado
          <select value={fit} onChange={(e) => { setFit(e.target.value); setDone(false); }}>
            <option value="relajado">Relajado</option><option value="oversize">Extra oversize</option>
          </select></label>
        <button className="btn btn-light" onClick={() => setDone(true)}>Encontrar mi talla</button>
      </div>
      <AnimatePresence>{done && (
        <motion.p className="fit-result" role="status" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          Tu talla recomendada es <b>{size}</b>. <Link href="/tienda">Comprar en {size} →</Link>
        </motion.p>)}
      </AnimatePresence>
    </div></Reveal>
  </section>;
}

/* ---------- Recently viewed ---------- */
export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const { recentlyViewed } = useStore();
  const items = recentlyViewed.filter((id) => id !== excludeId).slice(0, 4).map(productOf).filter(Boolean);
  if (items.length < 2) return null;
  return <section className="section wrap" style={{ paddingTop: 0 }}>
    <SectionTitle kicker="Tu historial" title="Vistos recientemente" />
    <ProductGrid items={items} />
  </section>;
}

/* ---------- Newsletter popup (once per session) ---------- */
export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(""); const [done, setDone] = useState(false);
  const { showToast } = useStore();
  useEffect(() => {
    if (sessionStorage.getItem("izan-popup")) return;
    const t = setTimeout(() => setOpen(true), 22000);
    return () => clearTimeout(t);
  }, []);
  const close = () => { setOpen(false); sessionStorage.setItem("izan-popup", "1"); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) { setDone(true); sessionStorage.setItem("izan-popup", "1"); showToast("¡Bienvenido al club IZAN!"); }
  };
  return <AnimatePresence>{open && <>
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
    <div className="modal-wrap" role="dialog" aria-modal="true" aria-label="Únete al club IZAN">
      <motion.div className="modal newsletter-pop"
        initial={{ opacity: 0, y: 50, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: .96 }}
        transition={{ type: "spring", damping: 24, stiffness: 280 }}>
        <button className="modal-x" aria-label="Cerrar" onClick={close}>✕</button>
        <p className="kicker">Club IZAN</p>
        <h3 className="qv-title">10% en tu primera compra</h3>
        {done ? <><p className="ok" style={{ margin: "14px 0" }}>✓ ¡Ya estás dentro! Tu código va en camino a {email}.</p>
          <button className="btn btn-dark btn-block" onClick={close}>Seguir comprando</button></>
        : <><p style={{ color: "var(--muted)", margin: "10px 0 18px" }}>
            Drops limitados, ventas privadas y acceso anticipado. Sin spam, lo prometemos.</p>
          <form onSubmit={submit}>
            <input type="email" required placeholder="tu@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn btn-dark btn-block" style={{ marginTop: 12 }}>Quiero mi 10%</button>
          </form>
          <button className="linklike" style={{ margin: "14px auto 0", display: "block" }} onClick={close}>No, gracias</button></>}
      </motion.div>
    </div></>}</AnimatePresence>;
}

/* ---------- Social proof popups ---------- */
const PROOF: [string, string, number][] = [
  ["Sofía de Bogotá", "compró Hoodie Oversize Heavy", 4], ["Mateo de Medellín", "compró Track Jacket 1980", 9],
  ["Laura de Cali", "compró Pack x3 Camisetas Premium", 14], ["Diego de Pereira", "compró Sweatpants Wide Leg", 21],
  ["Ana de Cartagena", "compró Camiseta Boxy Fit Glory", 27],
];
export function SocialProof() {
  const [idx, setIdx] = useState(-1);
  useEffect(() => {
    let alive = true; let timer: ReturnType<typeof setTimeout>;
    const cycle = (i: number) => {
      if (!alive) return;
      setIdx(i);
      timer = setTimeout(() => { setIdx(-1); timer = setTimeout(() => cycle((i + 1) % PROOF.length), 16000); }, 5200);
    };
    timer = setTimeout(() => cycle(0), 30000);
    return () => { alive = false; clearTimeout(timer); };
  }, []);
  const item = idx >= 0 ? PROOF[idx] : null;
  const p = PRODUCTS[idx >= 0 ? (idx * 9 + 2) % PRODUCTS.length : 0];
  return <AnimatePresence>{item && (
    <motion.div className="social-proof" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
      transition={{ type: "spring", damping: 24, stiffness: 260 }}>
      <div className="sp-thumb"><ProductArt p={p} /></div>
      <div><b>{item[0]}</b><p>{item[1]}</p><span>Hace {item[2]} min · ✓ Verificado</span></div>
      <button aria-label="Cerrar" onClick={() => setIdx(-1)}>✕</button>
    </motion.div>)}</AnimatePresence>;
}

/* ---------- Floating actions ---------- */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", on, { passive: true }); on();
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <>
    <motion.a className="wa-float" href="https://wa.me/573001234567" target="_blank" rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: "spring", damping: 14 }}
      whileHover={{ scale: 1.1, rotate: 6 }} whileTap={{ scale: .92 }}>💬</motion.a>
    <AnimatePresence>{showTop && (
      <motion.button className="top-float" aria-label="Volver arriba"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
        whileHover={{ y: -3 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</motion.button>)}
    </AnimatePresence>
  </>;
}

export function WowWidgets() {
  return <><QuickView /><SizeGuideModal /><NewsletterPopup /><SocialProof /><FloatingActions /></>;
}
