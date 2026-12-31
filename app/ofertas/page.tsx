import { PRODUCTS } from "@/data/products";
import { ShopView } from "@/components/shop";
export const metadata = { title: "Ofertas — IZAN" };
export default function Page() {
  return <ShopView title="Ofertas" sub="Precios especiales por tiempo limitado. Suma IZAN20 y ahorra más."
    items={PRODUCTS.filter((p) => p.compareAt)} hue={345} />;
}
