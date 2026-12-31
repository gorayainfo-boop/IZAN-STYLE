import Link from "next/link";
import { PageHero, Reveal } from "@/components/ui";
import { JOURNAL } from "@/data/products";
export const metadata = { title: "Journal — IZAN" };
export default function Page() {
  return <>
    <PageHero title="Journal" sub="Guías de estilo, telas y cuidado de tus prendas." hue={150} />
    <section className="section wrap"><div className="grid" style={{ gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))" }}>
      {JOURNAL.map((a,i) => <Reveal key={a.slug} i={i}><Link href={`/journal/${a.slug}`} className="journal-card">
        <div style={{ height:190, background:`linear-gradient(140deg,hsl(${a.hue} 55% 40%),hsl(${(a.hue+60)%360} 60% 18%))` }} />
        <div className="body"><time>{a.date}</time><h3>{a.title}</h3><p>{a.excerpt}</p><p><b>Leer más →</b></p></div>
      </Link></Reveal>)}
    </div></section>
  </>;
}
