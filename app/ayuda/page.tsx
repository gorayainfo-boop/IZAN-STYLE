import Link from "next/link";
import { PageHero, Reveal } from "@/components/ui";
export const metadata = { title: "Centro de ayuda — IZAN" };
const CARDS = [["🚚","Envíos","Despacho en 24-48h, entrega en 2-5 días hábiles. Gratis desde $250.000.","/rastrear","Rastrear pedido"],
["↩️","Cambios y devoluciones","15 días para cambios de talla o color con la prenda sin uso.","/faq","Ver condiciones"],
["📏","Guía de tallas","Nuestro corte es relajado: entre dos tallas, elige la menor.","/guia-tallas","Ver medidas"],
["💳","Pagos","Tarjeta, PSE, Nequi, Daviplata y contra entrega.","/faq","Métodos de pago"],
["💬","Contacto","Escríbenos y te respondemos en menos de 24h hábiles.","/contacto","Escribir ahora"],
["🎟️","Código IZAN20","20% OFF en tu compra ingresando el código en el checkout.","/tienda","Ir a comprar"]];
export default function Page() {
  return <><PageHero title="Centro de ayuda" sub="Estamos para acompañarte en cada detalle de tu compra." hue={180} />
  <section className="section wrap"><div className="trust">
    {CARDS.map(([ico,t,d,href,cta],i) => <Reveal key={t} i={i%3}><div><p className="ico">{ico}</p><h3>{t}</h3><p>{d}</p>
      <p style={{ marginTop:14 }}><Link className="view-all" href={href}>{cta} →</Link></p></div></Reveal>)}
  </div></section></>;
}
