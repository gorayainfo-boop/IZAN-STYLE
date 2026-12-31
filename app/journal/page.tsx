import Link from "next/link";
import { PageHero, Reveal } from "@/components/ui";
import { JOURNAL, px } from "@/data/products";
export const metadata = { title: "Journal — IZAN" };
export default function Page() {
  return <>
    <PageHero title="Journal" sub="Guías de estilo, telas y cuidado de tus prendas." hue={150} />
    <section className="section wrap"><div className="grid" style={{ gridTemplateColumns:"repeat(auto-fit,minmax(min(270px,100%),1fr))" }}>
      {JOURNAL.map((a,i) => <Reveal key={a.slug} i={i}><Link href={`/journal/${a.slug}`} className="journal-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={px(a.image, 800)} alt={a.title} loading="lazy" style={{ height:190, width:"100%", objectFit:"cover", display:"block" }} />
        <div className="body"><time>{a.date}</time><h3>{a.title}</h3><p>{a.excerpt}</p><p><b>Leer más →</b></p></div>
      </Link></Reveal>)}
    </div></section>
  </>;
}
