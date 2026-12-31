"use client";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { PageHero } from "@/components/ui";
import { useStore } from "@/lib/store";
import { formatCOP } from "@/data/products";
export default function Page() {
  const { orders, wishlist } = useStore();
  const [user, setUser] = useState("");
  useEffect(() => { setUser(localStorage.getItem("izan-user") || ""); }, []);
  const login = (e: FormEvent<HTMLFormElement>) => { e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("nombre") || "");
    localStorage.setItem("izan-user", name); setUser(name); };
  return <><PageHero title="Mi cuenta" sub={user ? `Hola, ${user}` : "Ingresa para ver tus pedidos y favoritos."} hue={240} />
  <section className="section wrap"><div className="two-col">
    <div className="panel"><h3>Historial de pedidos</h3>
      {orders.length === 0 ? <p style={{ color:"var(--muted)" }}>Aún no tienes pedidos. <Link href="/tienda" style={{ textDecoration:"underline" }}>Explora la tienda</Link></p>
      : orders.map(o => <div className="line" key={o.id}><span><b>{o.id}</b> · {o.date} · {o.status}</span><b>{formatCOP(o.total)}</b></div>)}
      <p style={{ marginTop:16 }}><Link className="view-all" href="/favoritos">Mis favoritos ({wishlist.length}) →</Link></p>
    </div>
    <div className="panel"><h3>{user ? "Sesión activa" : "Ingresar"}</h3>
      {user ? <><p style={{ color:"var(--muted)", marginBottom:16 }}>Sesión guardada en este dispositivo.</p>
        <button className="btn btn-ghost btn-block" onClick={() => { localStorage.removeItem("izan-user"); setUser(""); }}>Cerrar sesión</button></>
      : <form onSubmit={login}>
          <div className="field"><label>Nombre</label><input name="nombre" required /></div>
          <div className="field"><label>Correo</label><input name="correo" type="email" required /></div>
          <button className="btn btn-dark btn-block">Ingresar</button></form>}
    </div>
  </div></section></>;
}
