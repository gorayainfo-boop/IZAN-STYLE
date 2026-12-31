import Link from "next/link";
import { PageHero, Reveal } from "@/components/ui";
import { px } from "@/data/products";
export const metadata = { title: "Lookbook — IZAN" };
const LOOKS: [string,string,number][] = [["Noche urbana","Hoodie oversize + cargo negro",27960326],["Día de skate","Camiseta boxy + bermuda denim",1707816],
["Retro 1980","Track jacket + wide leg",15868727],["Minimal crema","Crewneck camel + sastre gris",18632573],
["Verde botella","Hoodie premium + jogger",17896464],["Acid wash","Camiseta carbón + parachute arena",16264964]];
export default function Page() {
  return <>
    <PageHero title="Lookbook" sub="Seis formas de llevar el heavyweight esta temporada." hue={230} />
    <section className="section wrap"><div className="look-grid">
      {LOOKS.map(([t,d,img],i) => <Reveal key={t} i={i%3}><Link href="/tienda" className="look">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg-img" src={px(img, 800)} alt={t} loading="lazy" />
        <span><b>{t}</b><br/><small>{d}</small></span></Link></Reveal>)}
    </div></section>
  </>;
}
