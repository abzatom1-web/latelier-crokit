import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useSpring } from 'framer-motion';
import { Check, Minus, Plus, Search, Send, ShoppingBag, Trash2, X } from 'lucide-react';
import { Reveal } from './Reveal';
import { supabase } from '../lib/supabase';

type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number | null;
};

type CartItem = Product & { quantity: number };

type CatalogEntry = { name: string; price: number; miniPrice?: number };

type DBProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number | null;
  mini_price: number | null;
  available: boolean;
};

const fallbackCatalog: Record<string, CatalogEntry[]> = {
  Beldi: [
    { name: 'Harcha Fromage', price: 3.5 }, { name: 'Harcha Nature', price: 3 }, { name: 'Harcha Olive', price: 3.5 }, { name: 'Harcha Orge', price: 3.5 }, { name: 'Mesmen olive', price: 6 }, { name: 'Mlaoui au Beurre', price: 6 }, { name: 'Msemen au beurre', price: 5 }, { name: 'Msemen épinard', price: 8 }, { name: 'Msemen Épinard Fromage', price: 8 }, { name: 'Msemen Farine Complète', price: 6 }, { name: 'Msemen khlli', price: 6 }, { name: 'Rghayef Khlii', price: 14 }, { name: 'Rghayef Poulet Légume', price: 14 }, { name: 'Rghayef V.H Légume', price: 14 }, { name: 'Rghayf Légumes Khlli', price: 14 }, { name: 'Rghayf Poulet Champignons', price: 13 },
  ],
  Cake: [
    { name: 'Basboussa', price: 150 }, { name: 'Cake à la Vanille', price: 65 }, { name: "Cake à l'orange choco", price: 75 }, { name: 'Cake Carotte', price: 110 }, { name: 'Cake Carotte Ronde', price: 150 }, { name: 'Cake Choco Fruits Secs', price: 75 }, { name: 'Cake Chocolat', price: 55 }, { name: 'Cake Citron', price: 55 }, { name: 'Cake Citron Framboise', price: 160 }, { name: 'Cake Citron Gourmand', price: 90 }, { name: 'Cake Fruits Rouge', price: 150 }, { name: 'Cake Fruits Sec', price: 150 }, { name: 'Cake Marbré', price: 75 }, { name: 'Cake Pomme', price: 140 },
  ],
  'Gâteau beldi': [
    { name: 'Amandine Cajoux', price: 210 }, { name: 'Amandine Pistache', price: 210 }, { name: 'Bahla Amande', price: 130 }, { name: 'Bahla Pistache', price: 160 }, { name: 'Bligha', price: 170 }, { name: "Boulettes d'énergie", price: 160 }, { name: 'Briouates Amande', price: 200 }, { name: 'Carré Nougat', price: 180 }, { name: 'Chebakia Amande', price: 200 }, { name: 'Choco Amande', price: 140 }, { name: 'Cigare Amande Praline', price: 210 }, { name: 'Crème Fraîche', price: 100 }, { name: 'Fekas Amande', price: 110 }, { name: 'Fekas Beldi', price: 95 }, { name: 'Fekas Choco Amande', price: 210 }, { name: 'Fekas Chocolat Pistache', price: 210 }, { name: 'Fekas Fruits Secs', price: 230 }, { name: 'Fekas Healthy', price: 200 }, { name: 'Fekas Noix', price: 220 }, { name: 'Fekas Pistache Pecan', price: 220 }, { name: 'Fekas Pistache Sucré Salé', price: 220 }, { name: "Fleur d'Amande", price: 170 }, { name: 'Gâteau dattes', price: 130 }, { name: 'Ghriba Amande', price: 200 }, { name: 'Ghriba Amande Café', price: 200 }, { name: 'Ghriba Amande Pistache', price: 210 }, { name: 'Ghriba Lotus', price: 130 }, { name: 'Ghriba Noix', price: 180 }, { name: 'Ghriba Noix Caramel', price: 160 }, { name: 'Ghriba Sésame Noix', price: 170 }, { name: 'Kaab Ghzal', price: 200 }, { name: 'Kaab Ghzal Chocolat', price: 265 }, { name: 'Macaron Beldi', price: 180 }, { name: 'Marchoucha', price: 140 }, { name: 'Marchouma', price: 150 }, { name: 'Mhencha', price: 210 }, { name: 'Mhencha Pistache', price: 220 }, { name: 'Rafaello', price: 150 }, { name: 'Rafaello Pistache', price: 170 }, { name: 'Richbond', price: 110 }, { name: 'Tartelette Amande Abricot', price: 220 }, { name: 'Tartelettes Amande Framboise', price: 230 }, { name: 'Tartelettes Amandine Café', price: 210 }, { name: 'Tartelettes Pistache', price: 220 }, { name: 'Tuiles caramel salé', price: 160 },
  ],
  Pain: [
    { name: 'Batbout', price: 3 }, { name: 'Le Pain Semoule', price: 3 }, { name: 'Pain Aux Olives et au Thym', price: 2.5 }, { name: 'Pain Brioche', price: 30 }, { name: 'Pain burger 2 p', price: 6 }, { name: 'Pain Complet', price: 3.5 }, { name: 'Pain de Mie Multi Céréales', price: 35 }, { name: 'Pain Orge', price: 3.5 }, { name: 'Pain Sandwiche 2 p', price: 5 },
  ],
  Brioche: [{ name: 'Brioche Chocolat', price: 5 }, { name: 'Brioche Chocolat 10 pers', price: 170 }, { name: 'Brioche Chocolat 6 Pers', price: 140 }, { name: 'Krachels', price: 2.5 }],
  Cookies: [{ name: 'Cookies American', price: 18 }, { name: 'Cookies Avoine 1 Kg', price: 190 }, { name: 'Cookies Brownies 1 Kg', price: 200 }, { name: 'Cookies Céréale', price: 180 }, { name: 'Cookies Chocolat', price: 6 }, { name: 'Cookies Lotus', price: 25 }, { name: 'Cookies Pistache', price: 28 }, { name: 'Cookies Red Velvet', price: 28 }, { name: 'Mini Cookies Americain 1 Kg', price: 170 }],
  Goûter: [{ name: 'Brownies 8 Pers', price: 180 }, { name: 'Brownies Morceau', price: 22 }, { name: 'Galette aux Pommes', price: 14 }, { name: 'Gaufre de Liège', price: 9 }, { name: 'Granola', price: 180 }, { name: 'Madeleine', price: 3 }, { name: 'Muffins Pistache', price: 14 }, { name: 'Muffins Amandes', price: 13 }, { name: 'Muffins Chocolat', price: 12 }, { name: 'Muffins Framboise', price: 12 }, { name: 'Muffins Vanille', price: 12 }],
  Sablé: [{ name: 'Sablé amande', price: 170 }, { name: 'Sablé Amande Croustillant', price: 170 }, { name: 'Sablé bretzel', price: 160 }, { name: 'Sablé café amande', price: 140 }, { name: 'Sablé Caramel', price: 130 }, { name: 'Sablé caramel beurre salé', price: 170 }, { name: 'Sablé Choco Café', price: 140 }, { name: 'Sablé Choco Framboise', price: 180 }, { name: 'Sablé Choco Noisette', price: 170 }, { name: 'Sablé Choco Orange', price: 160 }, { name: 'Sablé Citron', price: 140 }, { name: 'Sablé Confiture', price: 140 }, { name: 'Sablé Confiture Framboise', price: 170 }, { name: 'Sablé Ferrero', price: 180 }, { name: 'Sablé Feuilletine', price: 150 }, { name: 'Sablé fruits secs', price: 170 }, { name: 'Sablé Kunafa', price: 150 }, { name: 'Sablé Kunafa Citron', price: 140 }, { name: 'Sablé Kunafa Pistache', price: 170 }, { name: 'Sablé Lotus', price: 150 }, { name: 'Sablé Macaron', price: 180 }, { name: 'Sablé Mojito', price: 150 }, { name: 'Sablé Nestlé', price: 140 }, { name: 'Sablé noix choco', price: 160 }, { name: 'Sablé Nougatine', price: 160 }, { name: 'Sablé pistache', price: 180 }, { name: 'Sablé Salé', price: 130 }, { name: 'Sablé Salé Fruits Secs', price: 150 }, { name: 'Sablé Snickers', price: 160 }, { name: 'Sablé tropical', price: 160 }, { name: 'Sablé Viennois', price: 160 }],
  'Sablé salé': [{ name: 'Boulettes Salé Amande', price: 145 }, { name: 'Crok Italiennes', price: 145 }, { name: 'Salé Alumette', price: 145 }, { name: 'Salé Graine Courge', price: 145 }, { name: 'Salé Kunafa Amande', price: 160 }, { name: 'Salé Olive', price: 145 }, { name: 'Salé Saumon Fumé', price: 165 }, { name: 'Tuiles graine', price: 150 }],
  'Briouate & Pastilla': [{ name: 'Brioua Poulet Asiatique', price: 10, miniPrice: 8 }, { name: 'Brioua Poulet Citron', price: 12 }, { name: 'Brioua Poulet Épinards Fromage', price: 12 }, { name: 'Brioua Poulet Messlalla', price: 12 }, { name: 'Brioua V.H Légume', price: 11, miniPrice: 10 }, { name: 'Carré Shawarma', price: 11 }, { name: 'Cigare Char. Épinard Fromage', price: 12 }, { name: 'Cigare au Fromage', price: 9 }, { name: 'Cigare Saumon Crevette', price: 15 }, { name: 'Cigares Au Fromage 1KG', price: 230 }, { name: 'Cigares Épinards Saumon', price: 14, miniPrice: 12 }, { name: 'Nems Crevette Légume', price: 12 }, { name: 'Pastilla Saumon', price: 32 }, { name: 'Pastilla Poisson', price: 30, miniPrice: 20 }, { name: 'Pastilla Poulet', price: 20, miniPrice: 15 }],
  'Quiche, chausson & pizza': [{ name: 'Chaussons au Thon Fromage', price: 9 }, { name: 'Chaussons Crevettes', price: 13 }, { name: 'Chaussons Poulet Champignon', price: 12 }, { name: 'Chaussons Viande Hachée', price: 10 }, { name: 'Pizza Crevette', price: 13 }, { name: 'Pizza Poisson', price: 12 }, { name: 'Pizza Poulet', price: 11 }, { name: 'Pizza Saumon', price: 14 }, { name: 'Pizza Thon', price: 10 }, { name: 'Pizza V.H', price: 12 }, { name: 'Quiche Charcuterie Fromage', price: 12, miniPrice: 8 }, { name: 'Quiche Épinard Crevette', price: 15, miniPrice: 12 }, { name: 'Quiche Légume', price: 10 }, { name: 'Quiche Poulet', price: 12, miniPrice: 10 }, { name: 'Quiche Saumon Broccoli', price: 16, miniPrice: 12 }, { name: 'Quiche Thon', price: 12, miniPrice: 8 }, { name: 'Quiche V.H', price: 13 }, { name: 'Schneck au Thon Fromage', price: 10 }],
  Dessert: [{ name: 'Panacota', price: 25 }, { name: 'Tarte Amande et Pomme', price: 18 }, { name: 'Tarte Amande et Pomme 10Prs', price: 170 }, { name: 'Tarte au Citron', price: 16 }, { name: 'Tarte au Citron 6 Prs.', price: 100 }, { name: 'Tarte au Fruit Rouge', price: 90 }, { name: 'Tarte Choco Caramel', price: 120 }, { name: 'Tarte Citron 8 Prs', price: 150 }, { name: 'Tarte Framboise 10 Prs', price: 150 }, { name: 'Tarte Pomme Amande', price: 16 }, { name: 'Tartelette au Citron', price: 13 }, { name: 'Tartelette Choco Amande', price: 15 }, { name: 'Tartelette Framboise', price: 13 }, { name: 'Tartelette Fruit Sec', price: 210 }, { name: 'Tartes aux Framboises', price: 16 }, { name: 'Tiramisu', price: 55 }, { name: 'Tiramisu Pistache', price: 65 }, { name: 'Tiramisu Pot', price: 35 }],
};

const fallbackProducts: Product[] = Object.entries(fallbackCatalog).flatMap(([category, entries]) => entries.map((entry, index) => ({
  id: `${category}-${entry.name}-${index}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  name: entry.name,
  category,
  description: entry.miniPrice ? `Standard ${entry.price} MAD · Mini ${entry.miniPrice} MAD` : 'Préparé avec soin dans notre atelier.',
  price: entry.price,
})));

const fallbackById = new Map(fallbackProducts.map((p) => [p.id, p]));

const whatsappNumber = '212675002908';

function MagneticButton({ onClick, children, className }: { onClick: () => void; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 16 });
  const y = useSpring(0, { stiffness: 200, damping: 16 });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      style={{ x, y }}
      onMouseMove={(event) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        x.set(((event.clientX - rect.left) / rect.width - 0.5) * 14);
        y.set(((event.clientY - rect.top) / rect.height - 0.5) * 10);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

function formatPrice(price: number | null): string {
  return price === null ? 'Prix à confirmer' : `${price.toLocaleString('fr-FR')} MAD`;
}

export function ProductShop() {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [unavailable, setUnavailable] = useState<Set<string>>(new Set());
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState('Tous');
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [displayCount, setDisplayCount] = useState(12);
  useEffect(() => {
    let cancelled = false;
    if (!supabase) return;
    supabase.from('products').select('id, name, category, description, price, mini_price, available').then(({ data, error }) => {
      if (cancelled || error || !data || data.length === 0) return;
      const rows = data as DBProduct[];
      setProducts(rows.map((row) => {
        const mini = row.mini_price !== null ? Number(row.mini_price) : null;
        return {
          id: row.id,
          name: row.name,
          category: row.category,
          description: row.price !== null && mini !== null
            ? `Standard ${Number(row.price)} MAD · Mini ${mini} MAD`
            : 'Préparé avec soin dans notre atelier.',
          price: row.price !== null ? Number(row.price) : null,
        };
      }));
      setUnavailable(new Set(rows.filter((row) => !row.available).map((row) => row.id)));
    });
    return () => { cancelled = true; };
  }, []);

  const categories = ['Tous', ...new Set(products.map((product) => product.category))];
  const matchingProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('fr-FR');
    return products.filter((product) => {
      const matchesCategory = category === 'Tous' || product.category === category;
      const matchesSearch = !normalizedSearch || `${product.name} ${product.category}`.toLocaleLowerCase('fr-FR').includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);
  const visibleProducts = matchingProducts.slice(0, displayCount);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0);
  const hasPrices = cart.every((item) => item.price !== null);

  const addToCart = (product: Product) => {
    setRecentlyAdded(product.id);
    window.setTimeout(() => setRecentlyAdded((current) => current === product.id ? null : current), 1200);
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const quantityFor = (id: string): number => cart.find((item) => item.id === id)?.quantity ?? 0;

  const updateQuantity = (id: string, change: number) => {
    setCart((current) => current.flatMap((item) => {
      if (item.id !== id) return [item];
      const quantity = item.quantity + change;
      return quantity > 0 ? [{ ...item, quantity }] : [];
    }));
  };

  useEffect(() => {
    if (!cartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [cartOpen]);

  const message = useMemo(() => {
    const lines = cart.map((item) => `• ${item.name} × ${item.quantity}${item.price !== null ? ` — ${formatPrice(item.price * item.quantity)}` : ''}`);
    return `Bonjour Crok'it, je souhaite vérifier la disponibilité de cette commande :\n\n${lines.join('\n')}\n\n${hasPrices ? `Total indicatif : ${formatPrice(total)}` : 'Merci de me confirmer les prix, la disponibilité, la livraison et le paiement.'}`;
  }, [cart, hasPrices, total]);

  const sendOnWhatsApp = () => {
    const url = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderRow = (product: Product, index: number) => {
    const quantity = quantityFor(product.id);
    const isUnavailable = unavailable.has(product.id);
    const inCart = quantity > 0;
    return (
      <Reveal key={product.id} delay={Math.min(index, 8) * 0.02} y={14} className={`group relative border-b border-bordeaux-900/15 text-bordeaux-900 transition-colors duration-300 last:border-b-0 ${isUnavailable ? 'bg-cream-100/70 opacity-55' : inCart ? 'bg-gold-50' : 'bg-cream-50 hover:bg-gold-50/60'}`}>
        <div className={`absolute inset-y-0 left-0 w-1 origin-bottom transition-transform duration-500 ${inCart ? 'scale-y-100 bg-gold-600' : isUnavailable ? 'bg-transparent' : 'scale-y-0 bg-gold-600 group-hover:scale-y-100'}`} />
        <div className="grid items-center gap-3 px-4 py-3.5 sm:grid-cols-[minmax(0,1fr)_8rem_8.5rem] sm:gap-4 sm:py-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={`truncate font-display text-base uppercase leading-none transition-transform duration-300 group-hover:translate-x-1 sm:text-lg ${isUnavailable ? 'text-bordeaux-900/50' : ''}`}>{product.name}</h3>
              {inCart && !isUnavailable && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-600 px-1.5 text-[10px] font-bold text-cream-50">
                  ×{quantity}
                </motion.span>
              )}
              {isUnavailable && <span className="shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-red-700">Indisponible</span>}
            </div>
            {!isUnavailable && <p className="mt-1 truncate text-[11px] text-bordeaux-900/55">{product.description}</p>}
            {isUnavailable && <p className="mt-1 text-[11px] italic text-bordeaux-900/45">Momentanément épuisé — revenez bientôt.</p>}
          </div>
          <span className={`text-sm font-bold sm:text-right ${isUnavailable ? 'text-bordeaux-900/40 line-through' : 'text-gold-700'}`}>{formatPrice(product.price)}</span>
          <div className="flex items-center justify-between gap-2 sm:justify-end">
            {inCart ? (
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => updateQuantity(product.id, -1)} aria-label={`Retirer une unité de ${product.name}`} className="flex h-8 w-8 items-center justify-center border border-bordeaux-900/20 text-bordeaux-800 transition hover:border-bordeaux-700 hover:bg-bordeaux-800 hover:text-cream-50"><Minus size={13} /></button>
                <motion.span key={quantity} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="w-5 text-center text-xs font-bold text-bordeaux-900">{quantity}</motion.span>
                <motion.button type="button" onClick={() => addToCart(product)} whileTap={{ scale: 0.88 }} aria-label={`Ajouter une unité de ${product.name}`} className="flex h-8 w-8 items-center justify-center border border-bordeaux-800 bg-bordeaux-800 text-cream-50 transition hover:bg-gold-600 hover:text-bordeaux-900"><Plus size={13} /></motion.button>
              </div>
            ) : (
              <motion.button type="button" onClick={() => addToCart(product)} whileTap={{ scale: 0.95 }} disabled={isUnavailable} aria-label={isUnavailable ? `${product.name} indisponible` : `Ajouter ${product.name} au panier`} className={`inline-flex h-9 w-full items-center justify-center gap-1.5 border text-[11px] font-bold uppercase tracking-wider transition sm:w-auto sm:px-4 ${isUnavailable ? 'cursor-not-allowed border-bordeaux-900/15 bg-bordeaux-900/5 text-bordeaux-900/35' : 'border-bordeaux-800 bg-bordeaux-800 text-cream-50 hover:bg-gold-600 hover:text-bordeaux-900'}`}>
                {isUnavailable ? 'Épuisé' : 'Ajouter'}
                {!isUnavailable && <Plus size={13} />}
              </motion.button>
            )}
          </div>
        </div>
      </Reveal>
    );
  };

  return (
    <section id="commande" className="relative overflow-hidden bg-bordeaux-800 py-16 text-cream-50 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <p className="font-accent text-base italic text-gold-300">La boutique Crok'it</p>
        </Reveal>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal delay={0.05}>
            <h2 className="max-w-2xl font-display text-4xl uppercase leading-[0.92] tracking-tightest sm:text-6xl">Choisissez vos <span className="text-gold-300">gourmandises</span></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <MagneticButton onClick={() => setCartOpen(true)} className="group inline-flex w-fit items-center gap-3 border border-gold-300 bg-gold-300 px-5 py-3 text-sm font-bold text-bordeaux-900 shadow-lg shadow-bordeaux-950/25 transition-colors duration-300 hover:bg-gold-200">
              <ShoppingBag size={18} /> Mon panier {itemCount > 0 && <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-bordeaux-800 px-1.5 text-xs text-cream-50">{itemCount}</span>}
            </MagneticButton>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-200/75">Ajoutez vos envies au panier, puis envoyez-nous votre sélection sur WhatsApp. Nous vous répondrons pour confirmer la disponibilité, la livraison et le paiement.</p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-gold-300/50 bg-gold-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-200">
            <span className="text-sm leading-none">🎄</span>
            Commandes de fêtes : pensez à réserver à l'avance pour Noël et le Nouvel An
            <span className="text-sm leading-none">🎁</span>
          </div>
        </Reveal>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-cream-200/55">Les retours ne sont pas acceptés. Vérifiez votre sélection avant d'envoyer la demande.</p>

        <div className="mt-6">
          <label className="relative flex min-w-0 items-center">
            <Search size={17} className="pointer-events-none absolute left-4 text-cream-200/70" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Rechercher une gourmandise..." aria-label="Rechercher un produit" className="w-full rounded-xl border border-cream-50/20 bg-bordeaux-950/20 py-3 pl-11 pr-4 text-sm text-cream-50 outline-none transition placeholder:text-cream-200/55 focus:border-gold-300 focus:bg-bordeaux-950/35" />
          </label>
        </div>

        <div className="relative mt-5 -mx-6 overflow-x-auto px-6 pb-2 sm:mx-0 sm:px-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="relative flex w-max gap-1.5 rounded-full border border-cream-50/15 bg-bordeaux-950/30 p-1.5">
            {categories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => { setCategory(item); setDisplayCount(12); }}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-300 ${active ? 'text-bordeaux-900' : 'text-cream-200/70 hover:text-cream-50'}`}
                >
                  {active && (
                    <motion.span
                      layoutId="category-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gold-300"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 overflow-hidden border-y border-bordeaux-900/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {category === 'Tous' ? (
                [...new Set(visibleProducts.map((p) => p.category))].map((cat) => (
                  <div key={cat}>
                    <div className="flex items-baseline justify-between bg-bordeaux-900/25 px-4 py-2.5">
                      <h3 className="font-display text-base uppercase tracking-wide text-gold-300">{cat}</h3>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cream-200/50">{visibleProducts.filter((p) => p.category === cat).length} réf.</span>
                    </div>
                    {visibleProducts.filter((p) => p.category === cat).map((product, index) => renderRow(product, index))}
                  </div>
                ))
              ) : (
                visibleProducts.map((product, index) => renderRow(product, index))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        {matchingProducts.length > visibleProducts.length && <div className="mt-6 flex justify-center"><button type="button" onClick={() => setDisplayCount((count) => count + 12)} className="group inline-flex items-center gap-3 border-b border-gold-300/60 pb-2 text-sm font-bold text-gold-200 transition-colors hover:border-gold-200 hover:text-cream-50"><span>Voir plus de gourmandises</span><Plus size={16} className="transition-transform duration-300 group-hover:rotate-90" /></button></div>}
        {visibleProducts.length === 0 && <div className="border border-dashed border-cream-50/30 px-6 py-12 text-center text-cream-200/70">Aucune gourmandise ne correspond à votre recherche.</div>}
      </div>

      <AnimatePresence>
        {cartOpen && <><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} className="fixed inset-0 z-50 bg-bordeaux-950/65" /><motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-[28rem] flex-col border-l border-bordeaux-900/15 bg-cream-50 text-bordeaux-900 shadow-2xl"><div className="flex items-center justify-between border-b border-bordeaux-900/10 p-5 sm:p-6"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Votre sélection</p><h3 className="mt-1 font-display text-3xl uppercase">Mon panier</h3></div><button type="button" onClick={() => setCartOpen(false)} aria-label="Fermer le panier" className="rounded-full p-2 transition hover:bg-bordeaux-900/5"><X size={22} /></button></div><div className="flex-1 overflow-y-auto p-5 sm:p-6">{cart.length === 0 ? <div className="flex h-full flex-col items-center justify-center text-center"><ShoppingBag size={38} className="text-gold-600" /><p className="mt-4 font-display text-2xl uppercase">Votre panier est vide</p><p className="mt-2 text-sm text-bordeaux-900/60">Ajoutez vos gourmandises préférées pour commencer.</p></div> : <div className="space-y-3">{cart.map((item) => <motion.div layout key={item.id} className="group border border-bordeaux-900/10 bg-cream-50 p-4 transition-colors duration-300 hover:border-gold-500/70"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="truncate font-display text-base uppercase tracking-tight text-bordeaux-900">{item.name}</p><p className="mt-0.5 text-xs text-bordeaux-900/55">{item.price !== null ? `${formatPrice(item.price)} · l'unité` : 'Prix à confirmer'}</p></div><button type="button" onClick={() => setCart((current) => current.filter((cartItem) => cartItem.id !== item.id))} aria-label={`Retirer ${item.name}`} className="shrink-0 rounded-full p-1.5 text-bordeaux-900/40 transition-colors hover:bg-red-50 hover:text-red-700"><Trash2 size={15} /></button></div><div className="mt-3 flex items-center justify-between"><div className="flex items-center border border-bordeaux-900/15"><button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label={`Retirer une unité de ${item.name}`} className="flex h-8 w-8 items-center justify-center text-bordeaux-800 transition-colors hover:bg-bordeaux-800 hover:text-cream-50"><Minus size={13} /></button><motion.span key={item.quantity} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="w-8 text-center text-sm font-bold text-bordeaux-900">{item.quantity}</motion.span><button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label={`Ajouter une unité de ${item.name}`} className="flex h-8 w-8 items-center justify-center text-bordeaux-800 transition-colors hover:bg-bordeaux-800 hover:text-cream-50"><Plus size={13} /></button></div><span className="text-sm font-bold text-gold-700">{item.price !== null ? formatPrice(item.price * item.quantity) : '—'}</span></div></motion.div>)}</div>}</div>{cart.length > 0 && <div className="border-t border-bordeaux-900/10 bg-cream-100 p-5 sm:p-6"><div className="flex justify-between text-sm"><span>Total indicatif</span><strong>{hasPrices ? formatPrice(total) : 'À confirmer'}</strong></div><p className="mt-2 text-xs leading-relaxed text-bordeaux-900/55">La commande n'est pas encore validée. Nous confirmerons la disponibilité, la livraison et le paiement par WhatsApp.</p><button type="button" onClick={sendOnWhatsApp} className="mt-4 flex w-full items-center justify-center gap-2 border border-[#287a42] bg-[#287a42] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#216636]"><Send size={17} /> Envoyer sur WhatsApp</button><p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-bordeaux-900/55"><Check size={14} /> Sans paiement en ligne</p></div>}</motion.aside></>}
      </AnimatePresence>
    </section>
  );
}
