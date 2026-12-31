import Link from "next/link";
import { PageHero, Reveal } from "@/components/ui";
export const metadata = { title: "Lookbook — IZAN" };
const LOOKS: [string,string,number][] = [["Noche urbana","Hoodie oversize + cargo negro",230],["Día de skate","Camiseta boxy + bermuda denim",25],
["Retro 1980","Track jacket + wide leg",345],["Minimal crema","Crewneck camel + sastre gris",40],
["Verde botella","Hoodie premium + jogger",150],["Acid wash","Camiseta carbón + parachute arena",270]];
export default function Page() {
  return <>
    <PageHero title="Lookbook" sub="Seis formas de llevar el heavyweight esta temporada." hue={230} />
    <section className="section wrap"><div className="look-grid">
      {LOOKS.map(([t,d,h],i) => <Reveal key={t} i={i%3}><Link href="/tienda" className="look"
        style={{ background:`linear-gradient(160deg,hsl(${h} 55% 36%),hsl(${(h+60)%360} 60% 13%))` }}>
        <span><b>{t}</b><br/><small>{d}</small></span></Link></Reveal>)}
    </div></section>
  </>;
}
