import { notFound } from "next/navigation";
import { CATEGORIES, byCategory, Category } from "@/data/products";
import { ShopView } from "@/components/shop";
export function generateStaticParams() { return CATEGORIES.map((c) => ({ slug: c.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const hues: Record<string, number> = { camisetas: 220, hoodies: 280, pantalones: 150, jackets: 345, packs: 32 };
  return <ShopView title={cat!.label} sub={cat!.blurb} items={byCategory(slug as Category)} hue={hues[slug]} />;
}
