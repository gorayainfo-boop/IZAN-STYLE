import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Header, Footer, CartDrawer } from "@/components/chrome";
import { WowWidgets } from "@/components/wow";
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export const metadata: Metadata = {
  metadataBase: new URL("https://izan-style.vercel.app"),
  title: { default: "IZAN — Streetwear Heavyweight", template: "%s · IZAN" },
  description: "Camisetas, hoodies, jackets y pantalones de alto gramaje. Envío gratis desde $250.000, 20% OFF con IZAN20 y 15 días para cambios.",
  keywords: ["streetwear", "heavyweight", "hoodies oversize", "camisetas boxy", "track jacket", "IZAN"],
  openGraph: { title: "IZAN — Streetwear Heavyweight", description: "Viste pesado. Muévete ligero.", type: "website", locale: "es_CO", images: ["/models/tee-black.jpg"] },
  twitter: { card: "summary_large_image", title: "IZAN — Streetwear Heavyweight", description: "Viste pesado. Muévete ligero.", images: ["/models/tee-black.jpg"] },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = { "@context": "https://schema.org", "@type": "ClothingStore", name: "IZAN",
    url: "https://izan-style.vercel.app", image: "https://izan-style.vercel.app/models/tee-black.jpg",
    description: "Streetwear heavyweight: camisetas, hoodies, jackets y pantalones de alto gramaje.",
    priceRange: "$$", currenciesAccepted: "COP" };
  return <html lang="es"><body>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <StoreProvider>
      <Header /><main id="contenido">{children}</main><Footer /><CartDrawer /><WowWidgets />
    </StoreProvider>
  </body></html>;
}
