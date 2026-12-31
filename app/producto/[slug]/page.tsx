import { notFound } from "next/navigation";
import { PRODUCTS, bySlug } from "@/data/products";
import { ProductView } from "@/components/product";
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  return <ProductView p={p!} />;
}
