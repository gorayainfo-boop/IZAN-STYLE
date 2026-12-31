export type Category = "camisetas" | "hoodies" | "pantalones" | "jackets" | "packs";
export interface Product {
  id: string; slug: string; name: string; category: Category;
  price: number; compareAt?: number; sizes: string[]; colors: string[];
  hue: number; tag?: string; weight?: string; rating: number; reviews: number;
  image: string; imageAlt: string;
  description: string; isNew?: boolean; bestSeller?: boolean;
}
export const CATEGORIES: { slug: Category; label: string; blurb: string }[] = [
  { slug: "camisetas", label: "Camisetas", blurb: "Boxy fits y algodón pesado para todos los días." },
  { slug: "hoodies", label: "Hoodies", blurb: "Capuchas oversize con felpa gruesa y suave." },
  { slug: "pantalones", label: "Pantalones", blurb: "Wide leg, cargo y joggers de caída perfecta." },
  { slug: "jackets", label: "Jackets", blurb: "Track jackets estilo retro, edición limitada." },
  { slug: "packs", label: "Packs", blurb: "Combos armados para ahorrar sin pensar." },
];
const S = ["S", "M", "L", "XL"];
type Row = [string, Category, number, number | undefined, number, string | undefined, string | undefined];
const rows: Row[] = [
  ["Camiseta Boxy Fit Glory – Negra", "camisetas", 90000, 120000, 220, "LO NUEVO", "270g"],
  ["Camiseta Tank Top Imperial – Negra", "camisetas", 90000, undefined, 210, "LO NUEVO", "270g"],
  ["Camiseta Oversize Heavy – Blanca", "camisetas", 95000, 130000, 40, "BEST SELLER", "310g"],
  ["Camiseta Gráfica Sunset – Arena", "camisetas", 85000, undefined, 32, undefined, "270g"],
  ["Camiseta Boxy Fit – Gris Melange", "camisetas", 90000, 115000, 0, undefined, "270g"],
  ["Camiseta Premium Pima – Verde Oliva", "camisetas", 110000, undefined, 90, "PREMIUM", "310g"],
  ["Camiseta Crop Relaxed – Crema", "camisetas", 80000, 105000, 45, undefined, "240g"],
  ["Camiseta Logo Bordado – Azul Marino", "camisetas", 98000, undefined, 230, undefined, "270g"],
  ["Camiseta Acid Wash – Carbón", "camisetas", 92000, 125000, 260, "OFERTA", "270g"],
  ["Hoodie Oversize Heavy – Negro", "hoodies", 185000, 240000, 220, "BEST SELLER", "400g"],
  ["Sweater Knit Oversize – Degradé", "hoodies", 185000, undefined, 280, "LO NUEVO", "380g"],
  ["Hoodie Zip-Up – Gris Humo", "hoodies", 175000, 220000, 0, undefined, "400g"],
  ["Hoodie Gráfico Back Print – Blanco", "hoodies", 190000, undefined, 35, "LIMITADO", "400g"],
  ["Buzo Crewneck – Camel", "hoodies", 150000, 195000, 30, undefined, "360g"],
  ["Hoodie Tie-Dye – Lila", "hoodies", 165000, undefined, 270, undefined, "380g"],
  ["Hoodie Premium Fleece – Verde Botella", "hoodies", 210000, 260000, 140, "PREMIUM", "450g"],
  ["Buzo Half-Zip – Beige", "hoodies", 160000, undefined, 38, undefined, "360g"],
  ["Sweatpants Wide Leg – Gris", "pantalones", 150000, 190000, 0, "LO NUEVO", "340g"],
  ["Pantalón Cargo Utility – Negro", "pantalones", 165000, undefined, 220, "BEST SELLER", "320g"],
  ["Jogger Tapered – Azul Marino", "pantalones", 140000, 180000, 230, undefined, "340g"],
  ["Pantalón Wide Leg Denim – Índigo", "pantalones", 180000, undefined, 225, undefined, "12oz"],
  ["Short Deportivo Mesh – Negro", "pantalones", 75000, 98000, 215, "OFERTA", "180g"],
  ["Pantalón Parachute – Arena", "pantalones", 155000, undefined, 36, undefined, "300g"],
  ["Jogger Cargo – Verde Militar", "pantalones", 158000, 200000, 95, undefined, "320g"],
  ["Pantalón Sastre Relaxed – Gris", "pantalones", 170000, undefined, 0, "PREMIUM", "300g"],
  ["Bermuda Denim – Celeste", "pantalones", 110000, 140000, 205, undefined, "11oz"],
  ["Track Jacket 1980 – Negro", "jackets", 150000, 200000, 220, "LO NUEVO", "320g"],
  ["Track Jacket 1980 – Blanco", "jackets", 150000, undefined, 40, "LO NUEVO", "320g"],
  ["Track Jacket 1980 – Oro Rosa", "jackets", 150000, undefined, 345, "LIMITADO", "320g"],
  ["Chaqueta Bomber Satin – Verde", "jackets", 230000, 290000, 150, "PREMIUM", "350g"],
  ["Chaqueta Denim Trucker – Negra", "jackets", 240000, undefined, 225, undefined, "13oz"],
  ["Chaqueta Rompevientos – Roja", "jackets", 175000, 220000, 0, "OFERTA", "160g"],
  ["Chaqueta Puffer Corta – Crema", "jackets", 260000, 330000, 42, "BEST SELLER", "420g"],
  ["Chaqueta Coach Logo – Azul", "jackets", 185000, undefined, 215, undefined, "240g"],
  ["Pack x2 Camisetas Boxy – Negro/Blanco", "packs", 155000, 180000, 220, "AHORRA 14%", "270g"],
  ["Pack Hoodie + Jogger – Gris", "packs", 295000, 365000, 0, "AHORRA 19%", "400g"],
  ["Pack x3 Camisetas Premium", "packs", 235000, 285000, 200, "AHORRA 18%", "310g"],
  ["Pack Track Jacket + Pantalón 1980", "packs", 275000, 340000, 230, "LIMITADO", "320g"],
  ["Pack Esencial Diario – 4 Piezas", "packs", 320000, 420000, 160, "AHORRA 24%", "300g"],
  ["Pack x2 Hoodies Oversize", "packs", 330000, 410000, 275, "AHORRA 20%", "400g"],
  ["Pack Verano – Tank + Short", "packs", 145000, 185000, 25, "OFERTA", "200g"],
  ["Pack Denim – Chaqueta + Pantalón", "packs", 380000, 470000, 220, "PREMIUM", "13oz"],
];
/* Model photography: Goraya's own face (supplied reference), slim/smart build,
   generated studio shots in public/models — same model across the whole store. */
export const px = (id: number | string, w = 900) => typeof id === "string" ? id : `/models/tee-black.jpg`;
export const M = (n: string) => `/models/${n}.jpg`;
/** Scene/editorial photos for hero, tiles, lookbook and banners (same model). */
export const SCENE = {
  hero: M("tee-black"), superior: M("hoodie-black"), inferior: M("sweatpants-grey"), rack: M("hoodie-cream"),
  look1: M("track-black"), look2: M("tee-white"), teeDark: M("tee-black"), hoodieBack: M("hoodie-lilac"),
  hoodieJogger: M("hoodie-black"), folded: M("tee-beige"),
};
const MODEL_IMAGES = ["tee-black", "tank-black", "tee-white", "tee-beige", "hoodie-zip-grey", "tee-olive", "hoodie-cream", "jeans-indigo", "tee-black", "hoodie-black", "sweater-camel", "hoodie-zip-grey", "hoodie-cream", "sweater-camel", "hoodie-lilac", "hoodie-green", "hoodie-cream", "sweatpants-grey", "tee-black", "hoodie-black", "jeans-indigo", "tank-black", "tee-beige", "tee-olive", "sweatpants-grey", "jeans-indigo", "track-black", "track-white", "puffer-cream", "hoodie-green", "jeans-indigo", "windbreaker-red", "puffer-cream", "track-white", "tee-black", "hoodie-zip-grey", "tee-white", "track-black", "hoodie-black", "hoodie-lilac", "tank-black", "jeans-indigo"];
const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const PRODUCTS: Product[] = rows.map((r, i) => ({
  id: `p${i + 1}`, slug: slugify(r[0]), name: r[0], category: r[1], price: r[2],
  compareAt: r[3], hue: r[4], tag: r[5], weight: r[6],
  sizes: r[1] === "packs" ? ["M", "L", "XL"] : S,
  colors: ["Negro", "Blanco", "Gris"],
  rating: 4.4 + ((i * 7) % 6) / 10, reviews: 12 + ((i * 37) % 180),
  image: M(MODEL_IMAGES[i]), imageAlt: M(MODEL_IMAGES[i]),
  isNew: r[5] === "LO NUEVO" || i < 6, bestSeller: r[5] === "BEST SELLER" || i % 9 === 0,
  description: "Confeccionado con telas de alto gramaje, pensado para acompañarte con estilo y comodidad todo el día. Corte relajado, costuras reforzadas y acabado premium que se siente desde el primer uso.",
}));
export const formatCOP = (n: number) => "$" + n.toLocaleString("es-CO");
export const byCategory = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s);
export const JOURNAL = [
  { slug: "como-combinar-hoodie-oversize", image: "/models/hoodie-black.jpg", title: "Cómo combinar un hoodie oversize sin verte descuidado", date: "12 dic 2026", hue: 220, excerpt: "Tres fórmulas simples para que el oversize se vea intencional: proporciones, capas y calzado.", body: ["El secreto del oversize no es usar todo grande: es balancear. Si arriba llevas volumen, abajo busca una silueta recta o tapered que ordene el conjunto.", "Segunda fórmula: capas visibles. Una camiseta larga asomando bajo el hoodie crea profundidad y hace que el look se vea pensado, no improvisado.", "Y el calzado manda: sneakers limpios y de perfil bajo elevan cualquier hoodie. Evita zapatos demasiado chunky si el pantalón ya es wide leg."] },
  { slug: "gramaje-telas-guia", image: "/models/tee-white.jpg", title: "270g vs 310g: qué significa el gramaje de tu camiseta", date: "28 nov 2026", hue: 32, excerpt: "El peso de la tela define caída, durabilidad y sensación. Te explicamos cómo elegir.", body: ["El gramaje mide cuántos gramos pesa un metro cuadrado de tela. Una camiseta común ronda los 160g; nuestras líneas Heavy parten de 270g.", "A mayor gramaje, mejor caída y menos transparencia, pero también más calor. Para clima templado, 270g es el punto dulce; para noches frías, 310g.", "Además, las telas pesadas resisten mejor los lavados: mantienen la forma del cuello y no se deforman con el uso diario."] },
  { slug: "track-jacket-1980-historia", image: "/models/track-black.jpg", title: "Track jacket 1980: el regreso de un clásico", date: "15 nov 2026", hue: 345, excerpt: "De las pistas de atletismo a la calle: por qué esta silueta volvió para quedarse.", body: ["La track jacket nació en el deporte de los años setenta y explotó en los ochenta con franjas, cuellos altos y cierres metálicos.", "Hoy vuelve porque combina con todo: denim, joggers o incluso sastrería relajada. Es la capa ligera perfecta entre estaciones.", "Nuestra versión 1980 respeta la silueta original y suma tela técnica de 320g con acabado mate premium."] },
  { slug: "cuida-tu-ropa-heavyweight", image: "/models/hoodie-cream.jpg", title: "Cuida tu ropa heavyweight: guía de lavado", date: "2 nov 2026", hue: 150, excerpt: "Agua fría, del revés y sin secadora: así tus prendas pesadas duran años.", body: ["Lava siempre del revés con agua fría y ciclo suave. El calor es el enemigo número uno de las fibras de algodón pesado.", "Seca a la sombra colgando de los hombros para cuidar la forma. La secadora encoge y endurece la tela.", "Si planchas, hazlo a temperatura media y nunca directamente sobre estampados o bordados."] },
];
export const FAQS = [
  ["¿Cuánto tarda el envío?", "Despachamos en 24-48 horas hábiles. La entrega toma de 2 a 5 días hábiles según tu ciudad. Envío gratis en compras desde $250.000."],
  ["¿Puedo cambiar la talla?", "Sí. Tienes 15 días desde la entrega para cambios de talla o color, con la prenda sin uso y con etiquetas."],
  ["¿Qué métodos de pago aceptan?", "Tarjetas de crédito y débito, PSE, Nequi, Daviplata y pago contra entrega en ciudades principales."],
  ["¿Cómo sé mi talla?", "Revisa nuestra guía de tallas: nuestras prendas son de corte relajado, si estás entre dos tallas elige la menor."],
  ["¿Hacen envíos internacionales?", "Por ahora solo dentro de Colombia. Estamos trabajando para llegar a más países pronto."],
  ["¿El código IZAN20 cómo funciona?", "Ingresa IZAN20 en el checkout y obtén 20% de descuento en tu compra. No acumulable con otras promociones."],
];
