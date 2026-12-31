import Link from "next/link";
import { notFound } from "next/navigation";
import { JOURNAL, px } from "@/data/products";
export function generateStaticParams() { return JOURNAL.map(a => ({ slug: a.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = JOURNAL.find(x => x.slug === slug);
  if (!a) notFound();
  return <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={px(a!.image, 1600)} alt={a!.title} style={{ height: 380, width: "100%", objectFit: "cover", display: "block" }} />
    <article className="article">
      <p className="kicker">{a!.date} · Journal IZAN</p>
      <h1 style={{ fontSize:"clamp(1.9rem,4.5vw,3rem)", textTransform:"none" }}>{a!.title}</h1>
      {a!.body.map((p,i) => <p key={i}>{p}</p>)}
      <p><Link className="btn btn-dark" href="/journal">← Volver al Journal</Link></p>
    </article>
  </>;
}
