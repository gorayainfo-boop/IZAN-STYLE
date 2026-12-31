"use client";
import { FormEvent, useState } from "react";
import { PageHero } from "@/components/ui";
import { useStore } from "@/lib/store";
import { formatCOP } from "@/data/products";
export default function Page() {
  const { orders } = useStore();
  const [code, setCode] = useState(""); const [msg, setMsg] = useState("");
  const found = orders.find(o => o.id.toLowerCase() === code.trim().toLowerCase());
  const submit = (e: FormEvent) => { e.preventDefault();
    setMsg(found ? "" : "No encontramos un pedido con ese número. Revisa el código de tu confirmación (ej. IZ-123456)."); };
  return <><PageHero title="Rastrear pedido" sub="Ingresa el número de orden de tu confirmación." hue={190} />
  <section className="section wrap" style={{ maxWidth: 680 }}>
    <form className="panel" onSubmit={submit}><h3>Número de pedido</h3>
      <div className="field"><input value={code} onChange={e => setCode(e.target.value)} placeholder="IZ-000000" required /></div>
      <button className="btn btn-dark btn-block">Buscar pedido</button>
      {msg && <p style={{ color:"var(--accent)", fontWeight:700, marginTop:14 }}>{msg}</p>}
      {found && <div style={{ marginTop:20 }}>
        <div className="line"><span>Pedido</span><b>{found.id}</b></div>
        <div className="line"><span>Fecha</span><b>{found.date}</b></div>
        <div className="line"><span>Estado</span><b>{found.status}</b></div>
        <div className="line"><span>Total</span><b>{formatCOP(found.total)}</b></div>
        <div className="bar" style={{ marginTop:16 }}><div style={{ width:"45%" }} /></div>
        <p style={{ color:"var(--muted)", marginTop:10 }}>Tu pedido está en preparación. Entrega estimada: 2-5 días hábiles.</p>
      </div>}
    </form>
  </section></>;
}
