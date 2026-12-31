"use client";
import { FormEvent, useState } from "react";
import { PageHero, Reveal } from "@/components/ui";
export default function Page() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return <><PageHero title="Contacto" sub="Te respondemos en menos de 24 horas hábiles." hue={210} />
  <section className="section wrap"><div className="two-col">
    <Reveal>{sent ? <div className="panel" style={{ textAlign:"center", padding:56 }}>
        <p style={{ fontSize:"2.6rem" }}>✓</p><h3>Mensaje enviado</h3>
        <p style={{ color:"var(--muted)" }}>Gracias por escribirnos. Te contactaremos muy pronto.</p></div>
      : <form className="panel" onSubmit={submit}><h3>Escríbenos</h3>
        <div className="form-grid">
          <div className="field"><label>Nombre</label><input required placeholder="Tu nombre" /></div>
          <div className="field"><label>Correo</label><input required type="email" placeholder="tu@correo.com" /></div>
          <div className="field full"><label>Asunto</label>
            <select><option>Mi pedido</option><option>Cambios y devoluciones</option><option>Tallas</option><option>Otro</option></select></div>
          <div className="field full"><label>Mensaje</label><textarea required rows={5} placeholder="¿En qué te ayudamos?" /></div>
        </div><button className="btn btn-dark btn-block">Enviar mensaje</button></form>}</Reveal>
    <Reveal i={1}><div className="panel"><h3>Canales directos</h3>
      <div className="line"><span>WhatsApp</span><b>+57 300 000 0000</b></div>
      <div className="line"><span>Correo</span><b>hola@izan.store</b></div>
      <div className="line"><span>Instagram</span><b>@izan.store</b></div>
      <div className="line"><span>Showroom</span><b>Calle 82 # 12-45, Bogotá</b></div>
    </div></Reveal>
  </div></section></>;
}
