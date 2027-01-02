"use client";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, byCategory, CATEGORIES, JOURNAL, FAQS, SCENE, px } from "@/data/products";
import { Reveal, SectionTitle, ProductGrid, Marquee } from "@/components/ui";
import { FaqList } from "@/components/faq";
import { FitFinder, RecentlyViewed, SaleBanner, ShopTheLook, SocialGallery, StatsBand, Testimonials } from "@/components/wow";

const HERO_SLIDES = [
  { img: "/models/tee-black.jpg", kicker: "Nueva colección · HeavyWeight", title: <>Viste pesado.<br /><span>Muévete</span> ligero.</>, copy: "Streetwear de alto gramaje confeccionado para acompañarte con estilo y comodidad. 20% OFF con el código IZAN20.", href: "/tienda", cta: "Compra ahora" },
  { img: "/models/track-black.jpg", kicker: "Track Jacket 1980 · Edición limitada", title: <>Retro por fuera.<br /><span>Ultimate</span> por dentro.</>, copy: "La silueta clásica vuelve en tela técnica premium, corte relajado y acabado de lujo.", href: "/categoria/jackets", cta: "Ver jackets" },
  { img: "/models/hoodie-lilac.jpg", kicker: "Hoodies oversize · 400g", title: <>Suave, grueso,<br /><span>imposible</span> de ignorar.</>, copy: "Felpa pesada, capucha estructurada y caída perfecta para todos los días.", href: "/categoria/hoodies", cta: "Ver hoodies" },
  { img: "/models/puffer-cream.jpg", kicker: "Super Premium · 310g+", title: <>El drop que<br /><span>todos</span> miran.</>, copy: "Capas premium, envío gratis desde $250.000 y 15 días para cambios sin complicaciones.", href: "/ofertas", cta: "Comprar ofertas" },
];
const TILE_IMGS = ["/models/tee-black.jpg", "/models/hoodie-black.jpg", "/models/sweatpants-grey.jpg", "/models/track-black.jpg", "/models/tee-white.jpg"];
export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const nuevo = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const favoritos = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);
  const ofertas = PRODUCTS.filter((p) => p.compareAt).slice(0, 4);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSlide((v) => (v + 1) % HERO_SLIDES.length), 5200);
    return () => clearInterval(t);
  }, [paused]);
  const hero = HERO_SLIDES[slide];
  return <>
    <section className="hero hero-ultimate" ref={heroRef} aria-roledescription="carrusel" aria-label="Colección destacada IZAN"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {HERO_SLIDES.map((item, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={item.img} className={`hero-img hero-slide-img ${slide === i ? "hero-slide-on" : ""}`}
          src={item.img} alt={slide === i ? "Modelo IZAN con streetwear heavyweight" : ""} aria-hidden={slide !== i}
          loading={i === 0 ? "eager" : "lazy"} />
      ))}
      <div className="hero-blob" style={{ width: 460, height: 460, background: "#c8102e", top: -120, right: "8%" }} />
      <div className="hero-blob" style={{ width: 380, height: 380, background: "#3b5bff", bottom: -140, left: "4%", animationDelay: "1.4s" }} />
      <motion.div className="hero-inner" style={{ y }}>
        <AnimatePresence mode="wait"><motion.p key={`k-${slide}`} className="kicker" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .45 }}>{hero.kicker}</motion.p></AnimatePresence>
        <AnimatePresence mode="wait"><motion.div key={`copy-${slide}`} initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }}>
          <h1>{hero.title}</h1><p>{hero.copy}</p>
        </motion.div></AnimatePresence>
        <motion.div className="hero-ctas" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .55 }}>
          <Link className="btn btn-light" href={hero.href}>{hero.cta}</Link>
          <Link className="btn btn-ghost" style={{ color: "#fff", borderColor: "#fff" }} href="/colecciones">Ver colecciones</Link>
        </motion.div>
        <motion.div className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
          <div><b>42+</b><span>Productos</span></div><div><b>310g</b><span>Gramaje premium</span></div>
          <div><b>15 días</b><span>Para cambios</span></div><div><b>4.8★</b><span>Clientes felices</span></div>
        </motion.div>
      </motion.div>
      <div className="hero-controls" aria-label="Controles del carrusel">
        <button type="button" aria-label="Anterior" onClick={() => setSlide((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}>←</button>
        <div className="hero-progress">{HERO_SLIDES.map((_, i) => (
          <button key={i} type="button" aria-label={`Ir a la imagen ${i + 1}`} aria-current={slide === i}
            className={slide === i ? "hero-dot hero-dot-on" : "hero-dot"} onClick={() => setSlide(i)}>
            {slide === i && !paused && <motion.span key={slide} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.2, ease: "linear" }} />}
          </button>))}
        </div>
        <span className="hero-count">0{slide + 1} / 0{HERO_SLIDES.length}</span>
        <button type="button" aria-label="Siguiente" onClick={() => setSlide((slide + 1) % HERO_SLIDES.length)}>→</button>
      </div>
    </section>

    <Marquee items={["ENVÍO GRATIS DESDE $250.000", "20% OFF · IZAN20", "15 DÍAS PARA CAMBIOS", "PAGO CONTRA ENTREGA"]} />

    <section className="split">
      <Link href="/categoria/hoodies" className="split-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg-img" src={px(SCENE.superior, 1200)} alt="Hoodies y camisetas IZAN" />
        <Reveal><p className="kicker">Parte de arriba</p><h2>SUPERIOR</h2>
        <p>Hoodies, camisetas y jackets heavyweight.</p><span className="btn btn-light">COMPRA AHORA</span></Reveal>
      </Link>
      <Link href="/categoria/pantalones" className="split-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg-img" src={px(SCENE.inferior, 1200)} alt="Pantalones IZAN" />
        <Reveal i={1}><p className="kicker">Parte de abajo</p><h2>INFERIOR</h2>
        <p>Pantalones wide leg, cargo y joggers.</p><span className="btn btn-light">COMPRA AHORA</span></Reveal>
      </Link>
    </section>

    <section className="section wrap">
      <SectionTitle kicker="Explora" title="Categorías" />
      <div className="tiles">{CATEGORIES.map((c, i) => (
        <Reveal key={c.slug} i={i}><Link className="tile" href={`/categoria/${c.slug}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg-img" src={px(TILE_IMGS[i], 700)} alt={c.label} loading="lazy" />
          <span>{c.label} →</span></Link></Reveal>))}
      </div>
    </section>

    <section className="section wrap" style={{ paddingTop: 0 }}>
      <SectionTitle kicker="Recién llegado" title="LO NUEVO" href="/tienda?f=nuevo" />
      <ProductGrid items={nuevo} />
    </section>

    <ShopTheLook />

    <SaleBanner />

    <section className="section wrap">
      <SectionTitle kicker="Alto gramaje" title="HeavyWeight" href="/colecciones" />
      <Reveal><p style={{ maxWidth: 640, color: "var(--muted)", marginBottom: 26 }}>
        Confeccionados con telas de alto gramaje, pensados para acompañarte con estilo y comodidad.</p></Reveal>
      <div className="collections">
        <Reveal><div className="collection-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg-img" src={px(SCENE.teeDark, 1100)} alt="Premium Edition 270 gramos" loading="lazy" />
          <p className="kicker">Premium Edition</p><h3>270 Gramos</h3>
          <p>Explora Premium Edition: el equilibrio perfecto entre caída y frescura.</p>
          <Link className="btn btn-light" href="/colecciones">Ver colección</Link></div></Reveal>
        <Reveal i={1}><div className="collection-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg-img" src={px(SCENE.hoodieBack, 1100)} alt="Super Premium 310 gramos" loading="lazy" />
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

    <FitFinder />

    <section className="wrap banner-section"><Reveal><div className="banner">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="bg-img" src={px(SCENE.rack, 1400)} alt="Showroom IZAN" loading="lazy" />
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
      <div className="look-grid">{[["Noche urbana", SCENE.hero], ["Día de skate", SCENE.look2], ["Retro 1980", SCENE.look1]].map(([t, img], i) => (
        <Reveal key={t as string} i={i}><Link href="/lookbook" className="look">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg-img" src={px(img as string, 800)} alt={t as string} loading="lazy" />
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
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(260px,100%),1fr))" }}>
        {JOURNAL.slice(0, 3).map((a, i) => <Reveal key={a.slug} i={i}><Link href={`/journal/${a.slug}`} className="journal-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={px(a.image, 800)} alt={a.title} loading="lazy" style={{ height: 170, width: "100%", objectFit: "cover", display: "block" }} />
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
