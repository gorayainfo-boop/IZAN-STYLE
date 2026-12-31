import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Header, Footer, CartDrawer } from "@/components/chrome";
import { WowWidgets } from "@/components/wow";
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export const metadata: Metadata = {
  title: "IZAN — Streetwear Heavyweight",
  description: "Camisetas, hoodies, jackets y pantalones de alto gramaje. Envío gratis desde $250.000 y 15 días para cambios.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body>
    <StoreProvider>
      <Header /><main>{children}</main><Footer /><CartDrawer /><WowWidgets />
    </StoreProvider>
  </body></html>;
}
