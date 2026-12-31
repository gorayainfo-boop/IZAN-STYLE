import { PageHero, Reveal } from "@/components/ui";
export const metadata = { title: "Guía de tallas — IZAN" };
export default function Page() {
  const rows = [["S","96-101","76-81","68"],["M","102-107","82-87","70"],["L","108-113","88-93","72"],["XL","114-119","94-99","74"]];
  return <><PageHero title="Guía de tallas" sub="Medidas en centímetros. Nuestro corte es relajado: entre dos tallas, elige la menor." hue={120} />
  <section className="section wrap" style={{ maxWidth: 860 }}>
    <Reveal><div style={{ overflowX:"auto", borderRadius:16, border:"1px solid var(--line)" }}>
    <table><thead><tr><th>Talla</th><th>Pecho</th><th>Cintura</th><th>Largo camiseta</th></tr></thead>
    <tbody>{rows.map(r => <tr key={r[0]}>{r.map((c,i) => <td key={i}><b>{i===0?c:""}</b>{i>0?c:""}</td>)}</tr>)}</tbody></table></div></Reveal>
    <Reveal i={1}><p style={{ color:"var(--muted)", marginTop:22 }}>
      ¿Sigues con dudas? Escríbenos por WhatsApp con tu altura y peso y te recomendamos la talla ideal.
      Recuerda: tienes 15 días para cambios sin complicaciones.</p></Reveal>
  </section></>;
}
