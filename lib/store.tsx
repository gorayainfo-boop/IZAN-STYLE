"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Product, PRODUCTS } from "@/data/products";
export interface CartItem { productId: string; size: string; qty: number }
export interface Order { id: string; date: string; total: number; items: CartItem[]; name: string; status: string }
interface Store {
  cart: CartItem[]; wishlist: string[]; orders: Order[]; cartOpen: boolean;
  setCartOpen: (b: boolean) => void;
  addToCart: (p: Product, size: string, qty?: number) => void;
  addManyToCart: (items: { p: Product; size: string }[]) => void;
  removeFromCart: (id: string, size: string) => void;
  setQty: (id: string, size: string, qty: number) => void;
  toggleWish: (id: string) => void;
  clearCart: () => void; addOrder: (o: Order) => void;
  cartCount: number; cartTotal: number; toast: string; showToast: (m: string) => void;
  quickView: Product | null; setQuickView: (p: Product | null) => void;
  sizeGuideOpen: boolean; setSizeGuideOpen: (b: boolean) => void;
  recentlyViewed: string[]; markViewed: (id: string) => void;
}
const Ctx = createContext<Store | null>(null);
const load = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [fly, setFly] = useState<{ id: number; x: number; y: number; tx: number; ty: number; img: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setCart(load("izan-cart", [])); setWishlist(load("izan-wish", []));
    setOrders(load("izan-orders", [])); setRecentlyViewed(load("izan-recent", []));
  }, []);
  useEffect(() => { localStorage.setItem("izan-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("izan-wish", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("izan-orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("izan-recent", JSON.stringify(recentlyViewed)); }, [recentlyViewed]);
  const showToast = useCallback((m: string) => {
    setToast(m);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  }, []);
  useEffect(() => {
    const onFly = (e: Event) => {
      const d = (e as CustomEvent).detail as { x: number; y: number; img: string };
      const cart = document.getElementById("cart-button")?.getBoundingClientRect();
      if (!cart || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setFly({ id: Date.now(), x: d.x, y: d.y, tx: cart.left + cart.width / 2, ty: cart.top + cart.height / 2, img: d.img });
    };
    window.addEventListener("izan-fly", onFly);
    return () => window.removeEventListener("izan-fly", onFly);
  }, []);
  const markViewed = useCallback((id: string) => {
    setRecentlyViewed((r) => [id, ...r.filter((x) => x !== id)].slice(0, 8));
  }, []);
  const value: Store = {
    cart, wishlist, orders, cartOpen, setCartOpen, toast, showToast,
    quickView, setQuickView, sizeGuideOpen, setSizeGuideOpen, recentlyViewed, markViewed,
    addToCart: (p, size, qty = 1) => {
      setCart((c) => { const ex = c.find((i) => i.productId === p.id && i.size === size);
        return ex ? c.map((i) => i === ex ? { ...i, qty: i.qty + qty } : i) : [...c, { productId: p.id, size, qty }]; });
      setQuickView(null); showToast(`${p.name} agregado al carrito`);
      window.setTimeout(() => setCartOpen(true), 520);
    },
    addManyToCart: (items) => {
      setCart((c) => items.reduce((next, { p, size }) => {
        const ex = next.find((i) => i.productId === p.id && i.size === size);
        return ex ? next.map((i) => i === ex ? { ...i, qty: i.qty + 1 } : i) : [...next, { productId: p.id, size, qty: 1 }];
      }, c));
      setQuickView(null); showToast("Look completo agregado al carrito");
      window.setTimeout(() => setCartOpen(true), 520);
    },
    removeFromCart: (id, size) => setCart((c) => c.filter((i) => !(i.productId === id && i.size === size))),
    setQty: (id, size, qty) => setCart((c) => qty < 1 ? c.filter((i) => !(i.productId === id && i.size === size)) : c.map((i) => i.productId === id && i.size === size ? { ...i, qty } : i)),
    toggleWish: (id) => { setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]); showToast("Favoritos actualizados"); },
    clearCart: () => setCart([]),
    addOrder: (o) => setOrders((os) => [o, ...os]),
    cartCount: cart.reduce((a, i) => a + i.qty, 0),
    cartTotal: cart.reduce((a, i) => a + (PRODUCTS.find((p) => p.id === i.productId)?.price || 0) * i.qty, 0),
  };
  return <Ctx.Provider value={value}>{children}
    <AnimatePresence>{toast && (
      <motion.div className="toast" role="status"
        initial={{ opacity: 0, y: 24, x: "-50%", scale: .95 }}
        animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
        exit={{ opacity: 0, y: 12, x: "-50%" }}
        transition={{ type: "spring", damping: 22, stiffness: 320 }}>{toast}</motion.div>)}
    </AnimatePresence>
    <AnimatePresence>{fly && (
      <motion.img key={fly.id} className="fly-to-cart" src={fly.img} alt="" aria-hidden
        initial={{ left: fly.x - 34, top: fly.y - 42, opacity: 1, scale: 1, rotate: -4 }}
        animate={{ left: fly.tx - 16, top: fly.ty - 20, opacity: .25, scale: .34, rotate: 8 }}
        exit={{ opacity: 0 }} transition={{ duration: .68, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={() => setFly(null)} />)}
    </AnimatePresence>
  </Ctx.Provider>;
}
export const useStore = () => { const s = useContext(Ctx); if (!s) throw new Error("useStore outside provider"); return s; };
export const productOf = (id: string) => PRODUCTS.find((p) => p.id === id)!;
/** Deterministic demo stock: a few pieces show as sold out / low stock, Shopify-style. */
export const stockOf = (p: Product) => { const n = parseInt(p.id.slice(1), 10); return n % 13 === 6 ? 0 : n % 7 === 3 ? 3 : 24; };

/** Dispatch a fly-to-cart animation from the clicked control. */
export const flyToCart = (e: { currentTarget: HTMLElement }, img: string) => {
  const r = e.currentTarget.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent("izan-fly", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, img } }));
};
