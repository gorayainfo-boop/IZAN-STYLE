import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, bySlug } from "@/data/products";
import { ProductView } from "@/components/product";
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return { title: "Producto no encontrado" };
  return {
    title: p.name,
    description: `${p.description} ${p.weight ? `Gramaje ${p.weight}.` : ""} Envío gratis desde $250.000.`,
    openGraph: { title: `${p.name} · IZAN`, description: p.description, images: [p.image], type: "website" },
  };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const product = p!;
  const schema = {
    "@context": "https://schema.org", "@type": "Product", name: product.name,
    image: `https://izan-style.vercel.app${product.image}`, description: product.description,
    category: product.category, brand: { "@type": "Brand", name: "IZAN" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviews },
    offers: { "@type": "Offer", priceCurrency: "COP", price: product.price,
      availability: "https://schema.org/InStock", url: `https://izan-style.vercel.app/producto/${product.slug}` },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <ProductView p={product} />
  </>;
}
