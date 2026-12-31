"use client";
import { useMemo, useState } from "react";
import { Product, CATEGORIES } from "@/data/products";
import { ProductGrid, PageHero } from "./ui";
import Link from "next/link";
export function ShopView({ title, sub, items, hue = 220, initialQ = "", initialNew = false }:
  { title: string; sub?: string; items: Product[]; hue?: number; initialQ?: string; initialNew?: boolean }) {
  const [q, setQ] = useState(initialQ); const [sort, setSort] = useState("destacados");
  const [size, setSize] = useState(""); const [onlyNew, setOnlyNew] = useState(initialNew); const [max, setMax] = useState(400000);
  const list = useMemo(() => {
    let l = items.filter((p) => (!q || p.name.toLowerCase().includes(q.toLowerCase()))
      && (!size || p.sizes.includes(size)) && (!onlyNew || p.isNew) && p.price <= max);
    if (sort === "menor") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "mayor") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    if (sort === "nombre") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [items, q, sort, size, onlyNew, max]);
  return <>
    <PageHero title={title} sub={sub} hue={hue} />
    <section className="section wrap">
      <div className="toolbar">
        <input placeholder="Buscar en esta sección…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
          <option value="destacados">Destacados</option><option value="menor">Precio: menor a mayor</option>
          <option value="mayor">Precio: mayor a menor</option><option value="rating">Mejor valorados</option>
          <option value="nombre">Nombre A-Z</option></select>
        {["S", "M", "L", "XL"].map((s) => <button key={s} className={`chip ${size === s ? "chip-on" : ""}`}
          onClick={() => setSize(size === s ? "" : s)}>{s}</button>)}
        <button className={`chip ${onlyNew ? "chip-on" : ""}`} onClick={() => setOnlyNew(!onlyNew)}>Solo nuevo</button>
        <label className="range-field" style={{ textTransform: "none", letterSpacing: 0 }}>Hasta ${max.toLocaleString("es-CO")}
          <input type="range" min={70000} max={400000} step={10000} value={max} onChange={(e) => setMax(+e.target.value)} style={{ padding: 0, border: "none" }} /></label>
      </div>
      <p style={{ color: "var(--muted)", marginBottom: 20 }}>{list.length} productos</p>
      {list.length ? <ProductGrid items={list} /> : <div className="empty"><p>Nada por aquí con esos filtros.</p>
        <button className="btn btn-dark" onClick={() => { setQ(""); setSize(""); setOnlyNew(false); setMax(400000); }}>Limpiar filtros</button></div>}
      <div className="toolbar" style={{ marginTop: 44 }}>
        {CATEGORIES.map((c) => <Link key={c.slug} className="chip" href={`/categoria/${c.slug}`}>{c.label}</Link>)}
      </div>
    </section></>;
}
