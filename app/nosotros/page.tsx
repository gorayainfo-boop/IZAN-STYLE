import Link from "next/link";
import { PageHero, Reveal, Marquee } from "@/components/ui";
export const metadata = { title: "Nosotros — IZAN" };
export default function Page() {
  return <>
    <PageHero title="Nosotros" sub="Nacimos de una obsesión: que una camiseta se sienta como una prenda de verdad." hue={32} />
    <section className="section wrap" style={{ maxWidth: 820 }}>
      <Reveal><h2>Heavyweight o nada</h2>
      <p style={{ margin:"18px 0", color:"var(--muted)", fontSize:"1.08rem" }}>
        IZAN diseña streetwear de alto gramaje: telas de 270g a 450g, cortes relajados y costuras reforzadas.
        Creemos que la ropa buena se nota al tocarla, cae mejor, dura más y envejece con dignidad.</p>
      <p style={{ color:"var(--muted)", fontSize:"1.08rem" }}>
        Cada drop es limitado y cada prenda pasa control de calidad pieza por pieza antes de salir del taller.</p></Reveal>
    </section>
    <Marquee items={["270G","310G","400G","CORTE RELAJADO","HECHO PARA DURAR"]} />
    <section className="section wrap"><div className="trust">
      {[["🧵","Telas de alto gramaje","Algodón pesado seleccionado rollo por rollo."],
        ["✂️","Corte relajado","Siluetas oversize pensadas, no improvisadas."],
        ["♻️","Menos, pero mejor","Drops pequeños para evitar sobreproducción."]]
        .map(([ico,t,d],i) => <Reveal key={t} i={i}><div><p className="ico">{ico}</p><h3>{t}</h3><p>{d}</p></div></Reveal>)}
    </div>
    <p style={{ textAlign:"center", marginTop:44 }}><Link className="btn btn-dark" href="/tienda">Ver la tienda</Link></p></section>
  </>;
}
