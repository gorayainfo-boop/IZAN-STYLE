"use client";
import { FormEvent, useEffect, useState } from "react";
import { PageHero, ProductArt } from "@/components/ui";
import { PRODUCTS, Product, formatCOP, CATEGORIES, Category, px } from "@/data/products";
const CAT_IMG: Record<Category, string> = { camisetas: "/models/tee-black.jpg", hoodies: "/models/hoodie-black.jpg", pantalones: "/models/sweatpants-grey.jpg", jackets: "/models/track-black.jpg", packs: "/models/tee-white.jpg" };
import { useStore } from "@/lib/store";
export default function Page() {
  const { orders } = useStore();
  const [items, setItems] = useState<Product[]>(PRODUCTS);
  const [name, setName] = useState(""); const [price, setPrice] = useState(""); const [cat, setCat] = useState<Category>("camisetas");
  useEffect(() => { try { const v = localStorage.getItem("izan-admin-products"); if (v) setItems(JSON.parse(v)); } catch {} }, []);
  const save = (next: Product[]) => { setItems(next); localStorage.setItem("izan-admin-products", JSON.stringify(next)); };
  const add = (e: FormEvent) => { e.preventDefault();
    if (!name.trim() || !price) return;
    save([{ id: "p" + Date.now(), slug: name.toLowerCase().replace(/[^a-z0-9]+/g,"-"), name, category: cat,
      price: +price, sizes: ["S","M","L","XL"], colors: ["Negro"], hue: Math.floor(Math.random()*360),
      image: px(CAT_IMG[cat]), imageAlt: px(CAT_IMG[cat]),
      rating: 5, reviews: 0, description: "Producto agregado desde el administrador.", isNew: true }, ...items]);
    setName(""); setPrice(""); };
  return <><PageHero title="Administrar tienda" sub="Panel del dueño: productos y pedidos (demo local, sin servidor)." hue={0} />
  <section className="section wrap"><div className="two-col">
    <div className="panel"><h3>Productos ({items.length})</h3>
      <div style={{ maxHeight: 560, overflow:"auto" }}>
      {items.map(p => <div className="admin-row" key={p.id}>
        <div className="drawer-thumb"><ProductArt p={p} /></div>
        <div style={{ flex:1 }}><b>{p.name}</b><br/><span style={{ color:"var(--muted)" }}>{p.category} · {formatCOP(p.price)}</span></div>
        <button style={{ color:"var(--accent)", fontWeight:800 }} onClick={() => save(items.filter(x => x.id !== p.id))}>Eliminar</button>
      </div>)}
      </div>
      <button className="btn btn-ghost btn-block" style={{ marginTop:16 }} onClick={() => save(PRODUCTS)}>Restaurar catálogo original</button>
    </div>
    <div>
      <form className="panel" onSubmit={add} style={{ marginBottom:20 }}><h3>Agregar producto</h3>
        <div className="field"><label>Nombre</label><input value={name} onChange={e => setName(e.target.value)} required /></div>
        <div className="field"><label>Precio (COP)</label><input type="number" min={1000} step={1000} value={price} onChange={e => setPrice(e.target.value)} required /></div>
        <div className="field"><label>Categoría</label>
          <select value={cat} onChange={e => setCat(e.target.value as Category)}>
            {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.label}</option>)}</select></div>
        <button className="btn btn-dark btn-block">Agregar</button></form>
      <div className="panel"><h3>Pedidos recientes ({orders.length})</h3>
        {orders.length === 0 ? <p style={{ color:"var(--muted)" }}>Sin pedidos todavía en este dispositivo.</p>
        : orders.map(o => <div className="line" key={o.id}><span><b>{o.id}</b> · {o.name} · {o.status}</span><b>{formatCOP(o.total)}</b></div>)}
      </div>
    </div>
  </div></section></>;
}
