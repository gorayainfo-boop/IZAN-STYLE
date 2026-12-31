import { PageHero } from "@/components/ui";
import { FaqList } from "@/components/faq";
import { FAQS } from "@/data/products";
export const metadata = { title: "Preguntas frecuentes — IZAN" };
export default function Page() {
  return <><PageHero title="Preguntas frecuentes" sub="Todo lo que necesitas saber antes de comprar." hue={260} />
  <section className="section wrap" style={{ maxWidth: 860 }}><FaqList items={FAQS} /></section></>;
}
