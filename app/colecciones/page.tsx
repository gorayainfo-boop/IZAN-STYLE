import Link from "next/link";
import { PageHero, Reveal, ProductGrid, SectionTitle } from "@/components/ui";
import { PRODUCTS } from "@/data/products";
export const metadata = { title: "Colecciones — IZAN" };
export default function Page() {
  const cols = [
    ["270 Gramos · Premium Edition", "El equilibrio perfecto entre caída y frescura para todos los días.", 220, PRODUCTS.filter(p => p.weight === "270g").slice(0,4)],
    ["310 Gramos · Super Premium", "Máxima estructura y sensación de lujo en cada prenda.", 345, PRODUCTS.filter(p => p.weight === "310g" || p.weight === "400g").slice(0,4)],
    ["Track 1980", "La silueta retro que volvió para quedarse, en tres colores.", 280, PRODUCTS.filter(p => p.name.includes("1980")).slice(0,4)],
  ] as const;
  return <>
    <PageHero title="Colecciones" sub="Líneas pensadas por gramaje, silueta y actitud." hue={280} />
    {cols.map(([t, d, h, items]) => (
      <section className="section wrap" key={t}>
        <Reveal><div className="banner" style={{ background: `linear-gradient(120deg,hsl(${h} 55% 20%),hsl(${(h+60)%360} 60% 12%))`, marginBottom: 36 }}>
          <h2>{t}</h2><p>{d}</p><Link className="btn btn-light" href="/tienda">Ver colección</Link></div></Reveal>
        <ProductGrid items={[...items]} />
      </section>))}
  </>;
}
