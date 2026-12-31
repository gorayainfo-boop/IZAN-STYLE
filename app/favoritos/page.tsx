"use client";
import Link from "next/link";
import { PageHero, ProductGrid } from "@/components/ui";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/data/products";
export default function Page() {
  const { wishlist } = useStore();
  const items = PRODUCTS.filter(p => wishlist.includes(p.id));
  return <><PageHero title="Favoritos" sub="Tus prendas guardadas, listas cuando tú lo estés." hue={345} />
  <section className="section wrap">
    {items.length ? <ProductGrid items={items} /> : <div className="empty"><p>Aún no guardas favoritos. Toca el ♡ en cualquier producto.</p>
      <Link className="btn btn-dark" href="/tienda">Ver productos</Link></div>}
  </section></>;
}
