import Link from "next/link";
import { PageHero, Reveal } from "@/components/ui";
import { px } from "@/data/products";
export const metadata = { title: "Lookbook — IZAN" };
const LOOKS: [string,string,string][] = [["Noche urbana","Hoodie oversize + cargo negro","/models/hoodie-black.jpg"],["Día de skate","Camiseta boxy + bermuda denim","/models/tee-white.jpg"],
["Retro 1980","Track jacket + wide leg","/models/track-black.jpg"],["Minimal crema","Crewneck camel + sastre gris","/models/sweater-camel.jpg"],
["Verde botella","Hoodie premium + jogger","/models/hoodie-green.jpg"],["Acid wash","Camiseta carbón + parachute arena","/models/tee-beige.jpg"]];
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
