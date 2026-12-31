"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PRODUCTS, byCategory, CATEGORIES, JOURNAL, FAQS } from "@/data/products";
import { Reveal, SectionTitle, ProductGrid, Marquee } from "@/components/ui";
import { FaqList } from "@/components/faq";
import { RecentlyViewed, SaleBanner, SocialGallery, StatsBand, Testimonials } from "@/components/wow";

const HUES = [220, 280, 32, 150, 345];
export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const nuevo = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const favoritos = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);
  const ofertas = PRODUCTS.filter((p) => p.compareAt).slice(0, 4);
  return <>
    <section className="hero" ref={heroRef}>
      <div className="hero-blob" style={{ width: 460, height: 460, background: "#c8102e", top: -120, right: "8%" }} />
      <div className="hero-blob" style={{ width: 380, height: 380, background: "#3b5bff", bottom: -140, left: "4%", animationDelay: "1.4s" }} />
      <motion.div className="hero-inner" style={{ y }}>
        <motion.p className="kicker" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>Nueva colección · HeavyWeight</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }}>
          Viste pesado.<br /><span>Muévete</span> ligero.</motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .4 }}>
          Streetwear de alto gramaje confeccionado para acompañarte con estilo y comodidad. 20% OFF con el código IZAN20.</motion.p>
        <motion.div className="hero-ctas" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .55 }}>
          <Link className="btn btn-light" href="/tienda">Compra ahora</Link>
          <Link className="btn btn-ghost" style={{ color: "#fff", borderColor: "#fff" }} href="/colecciones">Ver colecciones</Link>
        </motion.div>
        <motion.div className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
          <div><b>42+</b><span>Productos</span></div><div><b>310g</b><span>Gramaje premium</span></div>
          <div><b>15 días</b><span>Para cambios</span></div><div><b>4.8★</b><span>Clientes felices</span></div>
        </motion.div>
      </motion.div>
    </section>

    <Marquee items={["ENVÍO GRATIS DESDE $250.000", "20% OFF · IZAN20", "15 DÍAS PARA CAMBIOS", "PAGO CONTRA ENTREGA"]} />

    <section className="split">
      <Link href="/categoria/hoodies" className="split-panel" style={{ background: "linear-gradient(140deg,#141a33,#3b2a6b 60%,#7a1030)" }}>
        <Reveal><p className="kicker">Parte de arriba</p><h2>SUPERIOR</h2>
        <p>Hoodies, camisetas y jackets heavyweight.</p><span className="btn btn-light">COMPRA AHORA</span></Reveal>
      </Link>
      <Link href="/categoria/pantalones" className="split-panel" style={{ background: "linear-gradient(140deg,#0e2a22,#14532d 55%,#8a6d1d)" }}>
        <Reveal i={1}><p className="kicker">Parte de abajo</p><h2>INFERIOR</h2>
        <p>Pantalones wide leg, cargo y joggers.</p><span className="btn btn-light">COMPRA AHORA</span></Reveal>
      </Link>
    </section>

    <section className="section wrap">
      <SectionTitle kicker="Explora" title="Categorías" />
      <div className="tiles">{CATEGORIES.map((c, i) => (
        <Reveal key={c.slug} i={i}><Link className="tile" href={`/categoria/${c.slug}`}
          style={{ background: `linear-gradient(150deg,hsl(${HUES[i]} 55% 30%),hsl(${(HUES[i] + 50) % 360} 60% 16%))` }}>
          <span>{c.label} →</span></Link></Reveal>))}
      </div>
    </section>

    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Recién llegado" title="LO NUEVO" href="/tienda?f=nuevo" />
      <ProductGrid items={nuevo} />
    </section>

    <SaleBanner />

    <section className="section wrap">
      <SectionTitle kicker="Alto gramaje" title="HeavyWeight" href="/colecciones" />
      <Reveal><p style={{ maxWidth: 640, color: "var(--muted)", marginBottom: 26 }}>
        Confeccionados con telas de alto gramaje, pensados para acompañarte con estilo y comodidad.</p></Reveal>
      <div className="collections">
        <Reveal><div className="collection-card" style={{ background: "linear-gradient(140deg,#1c2438,#42548c)" }}>
          <p className="kicker">Premium Edition</p><h3>270 Gramos</h3>
          <p>Explora Premium Edition: el equilibrio perfecto entre caída y frescura.</p>
          <Link className="btn btn-light" href="/colecciones">Ver colección</Link></div></Reveal>
        <Reveal i={1}><div className="collection-card" style={{ background: "linear-gradient(140deg,#2b1030,#7a1030)" }}>
          <p className="kicker">Super Premium</p><h3>310 Gramos</h3>
          <p>Explora Super Premium: máxima estructura, sensación de lujo.</p>
          <Link className="btn btn-light" href="/colecciones">Ver colección</Link></div></Reveal>
      </div>
    </section>

    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Los más vendidos" title="Favoritos" href="/tienda" />
      <ProductGrid items={favoritos} />
    </section>

    <StatsBand />

    <section className="wrap" style={{ marginTop: 72 }}><Reveal><div className="banner" style={{ background: "linear-gradient(120deg,#0d1020,#4a1030)" }}>
      <p className="kicker">Showroom</p><h2>Ven a probártelo</h2>
      <p>Visítanos, toca las telas y encuentra tu talla perfecta con atención personalizada.</p>
      <Link className="btn btn-light" href="/showroom">Cómo llegar</Link></div></Reveal></section>

    <section className="section wrap">
      <SectionTitle kicker="Capuchas" title="Hoodies" href="/categoria/hoodies" />
      <ProductGrid items={byCategory("hoodies").slice(0, 4)} />
    </section>
    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Esenciales" title="Camisetas" href="/categoria/camisetas" />
      <ProductGrid items={byCategory("camisetas").slice(0, 4)} />
    </section>

    <Marquee dark items={["IZAN HEAVYWEIGHT", "DISEÑADO PARA DURAR", "CORTE RELAJADO", "EDICIÓN LIMITADA"]} />

    <section className="section wrap">
      <SectionTitle kicker="Inspiración" title="Lookbook" href="/lookbook" />
      <div className="look-grid">{[["Noche urbana", 230], ["Día de skate", 25], ["Retro 1980", 345]].map(([t, h], i) => (
        <Reveal key={t as string} i={i}><Link href="/lookbook" className="look"
          style={{ background: `linear-gradient(160deg,hsl(${h} 55% 34%),hsl(${(Number(h) + 60) % 360} 60% 14%))` }}>
          <b>{t}</b></Link></Reveal>))}
      </div>
    </section>

    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Wide leg · Cargo · Joggers" title="Pantalones" href="/categoria/pantalones" />
      <ProductGrid items={byCategory("pantalones").slice(0, 4)} />
    </section>
    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Track 1980" title="Jackets" href="/categoria/jackets" />
      <ProductGrid items={byCategory("jackets").slice(0, 4)} />
    </section>
    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Ahorra armando tu combo" title="Packs" href="/categoria/packs" />
      <ProductGrid items={byCategory("packs").slice(0, 4)} />
    </section>
    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Precios especiales" title="Ofertas" href="/ofertas" />
      <ProductGrid items={ofertas} />
    </section>

    <Testimonials />

    <SocialGallery />

    <RecentlyViewed />

    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Historias y guías" title="Journal" href="/journal" />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
        {JOURNAL.slice(0, 3).map((a, i) => <Reveal key={a.slug} i={i}><Link href={`/journal/${a.slug}`} className="journal-card">
          <div style={{ height: 170, background: `linear-gradient(140deg,hsl(${a.hue} 55% 40%),hsl(${(a.hue + 60) % 360} 60% 18%))` }} />
          <div className="body"><time>{a.date}</time><h3>{a.title}</h3><p>{a.excerpt}</p></div></Link></Reveal>)}
      </div>
    </section>

    <section className="section wrap" style={{ paddingTop: 0 }}>
      <div className="trust">
        {[["🔒", "Pagos Seguros", "Múltiples métodos, confianza garantizada."],
          ["↩️", "15 días para cambios", "Flexibilidad para que compres sin preocupaciones."],
          ["💬", "Atención Personalizada", "Te acompañamos en cada detalle de tu compra."]]
          .map(([ico, t, d], i) => <Reveal key={t} i={i}><div><p className="ico">{ico}</p><h3>{t}</h3><p>{d}</p></div></Reveal>)}
      </div>
    </section>

    <section className="section wrap" style={{ paddingTop: 0, maxWidth: 860 }}>
      <SectionTitle kicker="Dudas" title="Preguntas frecuentes" href="/faq" />
      <FaqList items={FAQS.slice(0, 4)} />
    </section>
  </>;
}
