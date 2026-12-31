"use client";
import Link from "next/link";
import { PageHero, ProductArt } from "@/components/ui";
import { useStore, productOf } from "@/lib/store";
import { formatCOP } from "@/data/products";
export default function Page() {
  const { cart, setQty, removeFromCart, cartTotal } = useStore();
  const ship = cartTotal >= 250000 || cartTotal === 0 ? 0 : 15000;
  return <><PageHero title="Carrito" sub="Revisa tus prendas antes de finalizar la compra." hue={0} />
  <section className="section wrap">
    {cart.length === 0 ? <div className="empty"><p>Tu carrito está vacío.</p>
      <Link className="btn btn-dark" href="/tienda">Explorar la tienda</Link></div>
    : <div className="two-col"><div>
      {cart.map(i => { const p = productOf(i.productId); return (
        <div className="admin-row" key={i.productId+i.size}>
          <div className="drawer-thumb"><ProductArt p={p} /></div>
          <div style={{ flex:1 }}><b>{p.name}</b><br/><span style={{ color:"var(--muted)" }}>Talla {i.size} · {formatCOP(p.price)}</span>
            <div className="qty"><button onClick={() => setQty(i.productId,i.size,i.qty-1)}>−</button><span>{i.qty}</span>
            <button onClick={() => setQty(i.productId,i.size,i.qty+1)}>+</button></div></div>
          <div style={{ textAlign:"right" }}><b>{formatCOP(p.price*i.qty)}</b><br/>
            <button style={{ color:"var(--accent)", fontWeight:700 }} onClick={() => removeFromCart(i.productId,i.size)}>Quitar</button></div>
        </div>); })}
      </div>
      <div className="panel"><h3>Resumen</h3>
        <div className="line"><span>Subtotal</span><b>{formatCOP(cartTotal)}</b></div>
        <div className="line"><span>Envío</span><b>{ship === 0 ? "Gratis" : formatCOP(ship)}</b></div>
        <div className="line line-total"><span>Total</span><span>{formatCOP(cartTotal+ship)}</span></div>
        <Link className="btn btn-dark btn-block" href="/checkout" style={{ marginTop:16 }}>Finalizar compra</Link>
        <Link className="btn btn-ghost btn-block" href="/tienda" style={{ marginTop:10 }}>Seguir comprando</Link>
      </div></div>}
  </section></>;
}
