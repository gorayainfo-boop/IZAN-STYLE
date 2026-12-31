import { Suspense } from "react";
import { PRODUCTS } from "@/data/products";
import { ShopView } from "@/components/shop";
export const metadata = { title: "Toda la tienda — IZAN" };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; f?: string }> }) {
  const sp = await searchParams;
  return <Suspense><ShopView title="Toda la tienda" sub="Los 42 esenciales heavyweight en un solo lugar."
    items={PRODUCTS} initialQ={sp.q || ""} initialNew={sp.f === "nuevo"} /></Suspense>;
}
