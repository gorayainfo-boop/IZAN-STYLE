"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui";
import { useStore, productOf } from "@/lib/store";
import { formatCOP } from "@/data/products";
export default function Page() {
  const { cart, cartTotal, clearCart, addOrder } = useStore();
  const [promo, setPromo] = useState(""); const [applied, setApplied] = useState(false);
  const [pay, setPay] = useState("tarjeta"); const [done, setDone] = useState("");
  const discount = applied ? Math.round(cartTotal * 0.2) : 0;
  const ship = cartTotal - discount >= 250000 || cartTotal === 0 ? 0 : 15000;
  const total = cartTotal - discount + ship;
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const id = "IZ-" + Math.floor(100000 + Math.random() * 900000);
    addOrder({ id, date: new Date().toLocaleDateString("es-CO"), total, items: cart,
      name: String(fd.get("nombre") || ""), status: "En preparación" });
    clearCart(); setDone(id);
  };
  if (done) return <section className="section wrap checkout-done" style={{ maxWidth: 680, textAlign:"center" }}>
    <div className="confetti" aria-hidden>{Array.from({ length: 42 }).map((_, i) => (
      <motion.span key={i} initial={{ y: -30, x: 0, opacity: 1, rotate: 0 }}
        animate={{ y: 420 + (i % 7) * 28, x: ((i * 53) % 340) - 170, opacity: 0, rotate: 260 + i * 17 }}
        transition={{ duration: 2.4 + (i % 5) * .22, delay: (i % 9) * .07, ease: "easeOut" }}
        style={{ left: `${8 + (i * 37) % 84}%`, background: ["#c8102e", "#111", "#ffb703", "#3b5bff", "#7ee2a0"][i % 5] }} />))}
    </div>
    <motion.div initial={{ scale:.8, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:"spring", damping:14 }}>
      <p style={{ fontSize:"4rem" }}>🎉</p><h1 style={{ fontSize:"2.4rem" }}>¡Pedido confirmado!</h1>
      <p style={{ margin:"16px 0", color:"var(--muted)" }}>Tu orden <b>{done}</b> quedó registrada. Te escribiremos con la guía de envío.
      Puedes rastrearla con ese número en cualquier momento.</p>
      <Link className="btn btn-dark" href="/rastrear">Rastrear mi pedido</Link>{" "}
      <Link className="btn btn-ghost" href="/tienda">Seguir comprando</Link>
    </motion.div></section>;
  if (cart.length === 0) return <><PageHero title="Checkout" hue={0} />
    <section className="section wrap"><div className="empty"><p>No hay productos en tu carrito.</p>
    <Link className="btn btn-dark" href="/tienda">Ir a la tienda</Link></div></section></>;
  return <><PageHero title="Checkout" sub="Pago seguro · Sin cargos reales en esta demo." hue={0} />
  <section className="section wrap">
    <ol className="checkout-steps" aria-label="Progreso de compra">
      <li className="step-done"><span>1</span>Carrito</li><li className="step-on"><span>2</span>Envío y pago</li><li><span>3</span>Confirmación</li>
    </ol>
  <form onSubmit={submit}><div className="two-col">
    <div>
      <div className="panel" style={{ marginBottom:20 }}><h3>Datos de envío</h3>
        <div className="form-grid">
          <div className="field"><label>Nombre completo</label><input name="nombre" required /></div>
          <div className="field"><label>Correo</label><input name="correo" type="email" required /></div>
          <div className="field"><label>Teléfono / WhatsApp</label><input name="telefono" required /></div>
          <div className="field"><label>Ciudad</label><input name="ciudad" required /></div>
          <div className="field full"><label>Dirección</label><input name="direccion" required placeholder="Calle, número, barrio, apto" /></div>
        </div></div>
      <div className="panel"><h3>Método de pago</h3>
        {[["tarjeta","💳 Tarjeta de crédito / débito"],["pse","🏦 PSE"],["nequi","📱 Nequi / Daviplata"],["contra","💵 Pago contra entrega"]]
        .map(([v,l]) => <label key={v} style={{ display:"flex", gap:10, alignItems:"center", textTransform:"none", letterSpacing:0, fontSize:"1rem", padding:"10px 0", cursor:"pointer" }}>
          <input type="radio" name="pago" value={v} checked={pay===v} onChange={() => setPay(v)} style={{ width:"auto" }} />{l}</label>)}
        {pay === "tarjeta" && <div className="form-grid" style={{ marginTop:10 }}>
          <div className="field full"><label>Número de tarjeta</label><input inputMode="numeric" placeholder="4242 4242 4242 4242" required /></div>
          <div className="field"><label>Vencimiento</label><input placeholder="MM/AA" required /></div>
          <div className="field"><label>CVC</label><input placeholder="123" required /></div></div>}
      </div>
    </div>
    <div className="panel"><h3>Tu pedido</h3>
      {cart.map(i => { const p = productOf(i.productId); return (
        <div className="line" key={i.productId+i.size}><span>{p.name} · {i.size} × {i.qty}</span><b>{formatCOP(p.price*i.qty)}</b></div>); })}
      <div className="field" style={{ marginTop:16 }}><label>Código de descuento</label>
        <div className="promo-row">
          <input value={promo} onChange={e => setPromo(e.target.value)} placeholder="IZAN20" />
          <button type="button" className="btn btn-ghost" onClick={() => setApplied(promo.trim().toUpperCase() === "IZAN20")}>Aplicar</button>
        </div>
        {applied && <p className="ok" style={{ marginTop:8 }}>✓ 20% aplicado</p>}
      </div>
      <div className="line"><span>Subtotal</span><b>{formatCOP(cartTotal)}</b></div>
      {discount > 0 && <div className="line"><span>Descuento IZAN20</span><b>-{formatCOP(discount)}</b></div>}
      <div className="line"><span>Envío</span><b>{ship === 0 ? "Gratis" : formatCOP(ship)}</b></div>
      <div className="line line-total"><span>Total</span><span>{formatCOP(total)}</span></div>
      <button className="btn btn-dark btn-block" style={{ marginTop:18 }}>Confirmar pedido</button>
      <p style={{ color:"var(--muted)", fontSize:".85rem", marginTop:12 }}>🔒 Compra protegida · 15 días para cambios</p>
    </div>
  </div></form></section></>;
}
