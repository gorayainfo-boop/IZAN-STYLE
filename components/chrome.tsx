"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";
import { flyToCart, productOf, stockOf, useStore } from "@/lib/store";
import { CATEGORIES, formatCOP, PRODUCTS } from "@/data/products";
import { ProductArt } from "./ui";

const NAV = [["NUEVO", "/tienda?f=nuevo"], ["CAMISETAS", "/categoria/camisetas"], ["HOODIES", "/categoria/hoodies"], ["PACKS", "/categoria/packs"], ["PANTALONES", "/categoria/pantalones"], ["JACKETS", "/categoria/jackets"], ["OFERTAS", "/ofertas"]];
const ANNOUNCE = [
  "20% OFF CON EL CÓDIGO IZAN20",
  "ENVÍO GRATIS EN COMPRAS DESDE $250.000",
  "15 DÍAS PARA CAMBIOS SIN COMPLICACIONES",
  "PAGO CONTRA ENTREGA EN CIUDADES PRINCIPALES",
];
const POPULAR = ["Hoodie oversize", "Track jacket 1980", "Camiseta boxy", "Pantalón cargo", "Pack x3"];
export function Header() {
  const { cartCount, setCartOpen, wishlist } = useStore();
  const [menu, setMenu] = useState(false); const [search, setSearch] = useState(false); const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false); const [mega, setMega] = useState<string | null>(null);
  const [ann, setAnn] = useState(0);
  const router = useRouter();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", on, { passive: true }); on();
    const t = setInterval(() => setAnn((a) => (a + 1) % ANNOUNCE.length), 3600);
    return () => { window.removeEventListener("scroll", on); clearInterval(t); };
  }, []);
  const needle = q.trim().toLowerCase();
  const results = needle ? PRODUCTS.filter((p) => [p.name, p.category, p.tag || "", p.weight || "", ...p.colors].join(" ").toLowerCase().includes(needle)).slice(0, 6) : [];
  const submit = (e: FormEvent) => { e.preventDefault(); setSearch(false); router.push(`/tienda?q=${encodeURIComponent(q)}`); };
  const megaCat = CATEGORIES.find((c) => c.slug === mega);
  const megaItems = mega ? PRODUCTS.filter((p) => p.category === mega).slice(0, 4) : [];
  return <>
    <div className="announce announce-rot">
      <AnimatePresence mode="wait">
        <motion.span key={ann} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: .4 }}>
          ✦ {ANNOUNCE[ann]} ✦</motion.span>
      </AnimatePresence>
    </div>
    <header className={`header ${scrolled ? "header-scrolled" : ""}`} onMouseLeave={() => setMega(null)}>
      <button className="icon-btn only-mobile" aria-label="Menú" onClick={() => setMenu(!menu)}>☰</button>
      <Link href="/" className="logo">IZAN</Link>
      <nav className={`nav ${menu ? "nav-open" : ""}`}>
        {NAV.map(([label, href]) => {
          const slug = href.startsWith("/categoria/") ? href.split("/")[2] : null;
          return <Link key={label} href={href} onClick={() => setMenu(false)}
            onMouseEnter={() => setMega(slug)}
            className={label === "OFERTAS" ? "nav-sale" : ""}>{label}</Link>;
        })}
        <Link href="/colecciones" onClick={() => setMenu(false)} onMouseEnter={() => setMega(null)}>COLECCIONES</Link>
        <Link href="/lookbook" onClick={() => setMenu(false)} onMouseEnter={() => setMega(null)}>LOOKBOOK</Link>
        <Link href="/journal" onClick={() => setMenu(false)} onMouseEnter={() => setMega(null)}>JOURNAL</Link>
      </nav>
      <div className="header-actions">
        <button className="icon-btn" aria-label="Buscar" onClick={() => setSearch(!search)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></button>
        <Link className="icon-btn hide-sm" aria-label="Cuenta" href="/cuenta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></svg></Link>
        <Link className="icon-btn" aria-label="Favoritos" href="/favoritos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M12 20.5 4.7 13.2a4.9 4.9 0 0 1 7-6.9l.3.3.3-.3a4.9 4.9 0 0 1 7 6.9Z"/></svg>{wishlist.length > 0 && <em>{wishlist.length}</em>}</Link>
        <button id="cart-button" className="icon-btn" aria-label="Carrito" onClick={() => setCartOpen(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>
          <AnimatePresence>{cartCount > 0 && (
            <motion.em key={cartCount} initial={{ scale: .4 }} animate={{ scale: [1.5, 1] }} exit={{ scale: 0 }}>{cartCount}</motion.em>)}
          </AnimatePresence></button>
      </div>
      <AnimatePresence>{megaCat && (
        <motion.div className="mega" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .28 }}>
          <div className="mega-intro">
            <p className="kicker">{megaCat.label}</p>
            <h3>{megaCat.blurb}</h3>
            <Link className="view-all" href={`/categoria/${megaCat.slug}`} onClick={() => setMega(null)}>Ver todo {megaCat.label} →</Link>
            <div className="mega-links">
              <Link href="/tienda?f=nuevo">Lo nuevo</Link><Link href="/ofertas">Ofertas</Link>
              <Link href="/colecciones">HeavyWeight 270g / 310g</Link><Link href="/guia-tallas">Guía de tallas</Link>
            </div>
          </div>
          {megaItems.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }}>
              <Link className="mega-item" href={`/producto/${p.slug}`} onClick={() => setMega(null)}>
                <ProductArt p={p} /><b>{p.name}</b><span>{formatCOP(p.price)}</span>
              </Link></motion.div>))}
        </motion.div>)}
      </AnimatePresence>
    </header>
    <AnimatePresence>{search && (
      <motion.div className="searchbar" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
        <form onSubmit={submit}><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar hoodies, camisetas, jackets…" /></form>
        {!q.trim() && <div className="search-popular"><span>🔥 Popular:</span>
          {POPULAR.map((s) => <button key={s} className="chip" onClick={() => setQ(s.split(" ")[0])}>{s}</button>)}</div>}
        {results.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .05 }}>
            <Link href={`/producto/${p.slug}`} className="search-hit" onClick={() => setSearch(false)}>
              <span className="search-thumb"><ProductArt p={p} /></span>
              <span className="search-name">{p.name}<small>{p.category} · ★ {p.rating.toFixed(1)}</small></span>
              <b>{formatCOP(p.price)}</b></Link></motion.div>))}
        {q.trim() && results.length === 0 && <p className="search-none">Sin resultados para “{q}”. Prueba con “hoodie” o “jacket”.</p>}
      </motion.div>)}</AnimatePresence>
  </>;
}
export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, removeFromCart, cartTotal, addToCart } = useStore();
  const FREE = 250000; const pct = Math.min(100, (cartTotal / FREE) * 100);
  const inCart = new Set(cart.map((i) => i.productId));
  const upsells = PRODUCTS.filter((p) => !inCart.has(p.id) && stockOf(p) > 0 && (p.bestSeller || p.compareAt)).slice(0, 3);
  const savings = cart.reduce((sum, i) => { const p = productOf(i.productId); return sum + Math.max(0, (p.compareAt || p.price) - p.price) * i.qty; }, 0);
  return <AnimatePresence>{cartOpen && <>
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
    <motion.aside className="drawer" initial={{ x: "105%" }} animate={{ x: 0 }} exit={{ x: "105%" }} transition={{ type: "spring", damping: 30, stiffness: 260 }}>
      <div className="drawer-head"><h3>Tu carrito</h3><button className="icon-btn" onClick={() => setCartOpen(false)}>✕</button></div>
      <div className="ship-progress">
        <p>{cartTotal >= FREE ? "🎉 ¡Tienes envío gratis!" : `Te faltan ${formatCOP(FREE - cartTotal)} para envío gratis`}</p>
        <div className="bar"><motion.div animate={{ width: pct + "%" }} transition={{ duration: 0.6 }} /></div>
      </div>
      {cart.length === 0 ? <div className="empty"><p>Tu carrito está vacío.</p><Link className="btn btn-dark" href="/tienda" onClick={() => setCartOpen(false)}>Ver la tienda</Link></div>
      : <>
        <div className="drawer-items">{cart.map((i) => { const p = productOf(i.productId); return (
          <motion.div layout key={i.productId + i.size} className="drawer-item" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <div className="drawer-thumb"><ProductArt p={p} /></div>
            <div className="drawer-info"><b>{p.name}</b><span>Talla {i.size}</span>
              <div className="qty"><button onClick={() => setQty(i.productId, i.size, i.qty - 1)}>−</button><span>{i.qty}</span><button onClick={() => setQty(i.productId, i.size, i.qty + 1)}>+</button></div>
            </div>
            <div className="drawer-price"><b>{formatCOP(p.price * i.qty)}</b><button onClick={() => removeFromCart(i.productId, i.size)}>Quitar</button></div>
          </motion.div>); })}
        {upsells.length > 0 && <div className="cart-upsell">
          <h4>Completa tu pedido</h4>
          {upsells.map((p) => <div className="upsell-row" key={p.id}>
            <div className="upsell-thumb"><ProductArt p={p} /></div>
            <div><b>{p.name}</b><span>{formatCOP(p.price)}{p.compareAt && <s> {formatCOP(p.compareAt)}</s>}</span></div>
            <button type="button" aria-label={`Agregar ${p.name}`} onClick={(e) => { flyToCart(e, p.image); addToCart(p, p.sizes.includes("M") ? "M" : p.sizes[0]); }}>+ Agregar</button>
          </div>)}
        </div>}
        </div>
        <div className="drawer-foot">
          {savings > 0 && <p className="drawer-savings"><span>Ya estás ahorrando</span><b>-{formatCOP(savings)}</b></p>}
          <p><span>Subtotal</span><b>{formatCOP(cartTotal)}</b></p>
          <Link className="btn btn-dark btn-block" href="/checkout" onClick={() => setCartOpen(false)}>Finalizar compra</Link>
          <Link className="btn btn-ghost btn-block" href="/carrito" onClick={() => setCartOpen(false)}>Ver carrito</Link>
        </div></>}
    </motion.aside></>}</AnimatePresence>;
}
export function Footer() {
  const [email, setEmail] = useState(""); const [done, setDone] = useState(false);
  return <footer className="footer">
    <div className="footer-news">
      <h2>Únete al club IZAN</h2><p>10% en tu primera compra y acceso anticipado a drops limitados.</p>
      {done ? <p className="ok">✓ ¡Ya estás dentro! Revisa tu correo.</p> :
      <form onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setDone(true); }}>
        <input type="email" required placeholder="tu@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn btn-light">Suscribirme</button></form>}
    </div>
    <div className="footer-cols">
      <div><p className="logo logo-light">IZAN</p><p>Streetwear heavyweight diseñado para durar. Telas de alto gramaje, cortes relajados, actitud todos los días.</p>
        <p className="socials">Instagram · TikTok · WhatsApp</p></div>
      <div><h4>Tienda</h4>{NAV.map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}</div>
      <div><h4>Ayuda</h4><Link href="/ayuda">Centro de ayuda</Link><Link href="/faq">Preguntas frecuentes</Link><Link href="/guia-tallas">Guía de tallas</Link><Link href="/rastrear">Rastrear pedido</Link><Link href="/contacto">Contacto</Link></div>
      <div><h4>Marca</h4><Link href="/nosotros">Nosotros</Link><Link href="/showroom">Showroom</Link><Link href="/lookbook">Lookbook</Link><Link href="/journal">Journal</Link><Link href="/colecciones">Colecciones</Link><Link href="/admin">Administrar tienda</Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 IZAN. Todos los derechos reservados.</span>
      <span className="pay-badges">{["VISA", "Mastercard", "AMEX", "PSE", "Nequi", "Daviplata", "Contra entrega"].map((b) => <span key={b} className="pay-pill">{b}</span>)}</span></div>
  </footer>;
}
