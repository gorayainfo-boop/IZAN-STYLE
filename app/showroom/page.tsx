import { PageHero, Reveal } from "@/components/ui";
import { px, SCENE } from "@/data/products";
export const metadata = { title: "Showroom — IZAN" };
export default function Page() {
  return <>
    <PageHero title="Showroom" sub="Ven, toca las telas y encuentra tu talla perfecta." hue={200} />
    <section className="section wrap"><div className="two-col">
      <Reveal><div className="panel"><h3>Visítanos</h3>
        <div className="line"><span>Dirección</span><b>Calle 82 # 12-45, Bogotá</b></div>
        <div className="line"><span>Lunes a sábado</span><b>10:00 a.m. – 8:00 p.m.</b></div>
        <div className="line"><span>Domingos</span><b>11:00 a.m. – 6:00 p.m.</b></div>
        <div className="line"><span>WhatsApp</span><b>+57 300 000 0000</b></div>
        <p style={{ color:"var(--muted)", marginTop:14 }}>Recoge tu pedido en tienda sin costo y prueba cambios de talla al instante.</p>
      </div></Reveal>
      <Reveal i={1}><div className="banner" style={{ minHeight:320, display:"flex", flexDirection:"column", justifyContent:"center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg-img" src={px(SCENE.rack, 1200)} alt="IZAN Showroom" loading="lazy" />
        <h2>IZAN Showroom</h2><p>Probadores amplios, café de la casa y todo el catálogo en físico.</p></div></Reveal>
    </div></section>
  </>;
}
