# IZAN Store

Full multi-page e-commerce storefront (Next.js App Router + TypeScript + Framer Motion),
modelled on the structure of a modern streetwear shop. Original artwork is generated
with CSS gradients/SVG — no third-party photos or copy.

## Run locally
```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## What's inside
- Long animated homepage: parallax hero, SUPERIOR/INFERIOR split panels, LO NUEVO,
  HeavyWeight 270g/310g collections, category sections, lookbook, reviews, journal, FAQ
- Pages: tienda (filters/sort/search), categoria/[slug], producto/[slug] (sizes, gallery,
  reviews), ofertas, colecciones, lookbook, journal + articles, nosotros, showroom,
  contacto, ayuda, faq, guia-tallas, rastrear, carrito, checkout, cuenta, favoritos, admin
- 42 products in `data/products.ts` (COP pricing, sizes, ratings)
- Cart drawer with free-shipping progress, wishlist, checkout with promo code **IZAN20**
  (20% off), order confirmation + tracking — all client-side with localStorage
- Animations: scroll-reveal stagger, hero parallax + floating blobs, marquees,
  hover second-view product cards, spring cart drawer/modals, page transitions,
  skeleton loading, animated counters, sale countdown, testimonial carousel
- Shopify-style wow features: mega-menu, sticky shrink header, rotating announcement
  bar, search suggestions, quick-view + size-guide modals, stock badges
  (Nuevo/-20%/Agotado), recently viewed, newsletter popup, social-proof popups,
  Instagram gallery, WhatsApp float, back-to-top, sticky mobile buy bar
- No real payment gateway: orders are stored locally only

## Deploy
Import the repo into Vercel (framework preset: Next.js) — no environment variables needed.
