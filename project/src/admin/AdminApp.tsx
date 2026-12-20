import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { supabase, type ProductRow } from '../lib/supabase';

export function AdminApp() {
  return <AdminPanel />;
}

function AdminPanel() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [miniPrice, setMiniPrice] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const load = async () => {
    if (!supabase) {
      setLoadError('Connexion à la base indisponible. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans les réglages Vercel puis redéployez.');
      setLoading(false);
      return;
    }
    const { data, error } = await supabase.from('products').select('*').order('category').order('name');
    if (error) setLoadError('Impossible de charger le catalogue. Vérifiez la connexion à la base.');
    if (!error && data) { setProducts(data as ProductRow[]); setLoadError(null); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const addProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!supabase) { setFormError('Connexion à la base indisponible. Vérifiez les réglages Vercel.'); return; }
    const parsedPrice = price.trim() === '' ? null : Number(price.replace(',', '.'));
    const parsedMini = miniPrice.trim() === '' ? null : Number(miniPrice.replace(',', '.'));
    if (!name.trim() || !category.trim()) { setFormError('Le nom et la catégorie sont obligatoires.'); return; }
    if (parsedPrice !== null && (Number.isNaN(parsedPrice) || parsedPrice < 0)) { setFormError('Prix invalide.'); return; }
    if (parsedMini !== null && (Number.isNaN(parsedMini) || parsedMini < 0)) { setFormError('Prix mini invalide.'); return; }

    const { error } = await supabase
      .from('products')
      .insert({
        name: name.trim(),
        category: category.trim(),
        description: description.trim(),
        price: parsedPrice,
        mini_price: parsedMini,
        available: true,
      });
    if (error) { setFormError("Impossible d'ajouter le produit."); return; }
    setName(''); setPrice(''); setMiniPrice(''); setDescription('');
    load();
  };

  const toggleAvailable = async (row: ProductRow) => {
    if (!supabase) return;
    await supabase.from('products').update({ available: !row.available, updated_at: new Date().toISOString() }).eq('id', row.id);
    load();
  };

  const removeProduct = async (row: ProductRow) => {
    if (!supabase) return;
    await supabase.from('products').delete().eq('id', row.id);
    load();
  };

  const grouped = products.reduce<Record<string, ProductRow[]>>((acc, row) => {
    (acc[row.category] ??= []).push(row);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-cream-100 text-bordeaux-900">
      <header className="flex items-center justify-between border-b border-bordeaux-900/10 bg-cream-50 px-6 py-4 sm:px-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Atelier Crok'it</p>
          <h1 className="font-display text-2xl uppercase">Panneau admin</h1>
        </div>
        <a href="/" className="inline-flex items-center gap-2 border border-bordeaux-700 px-4 py-2 text-sm font-bold text-bordeaux-800 transition hover:bg-bordeaux-700 hover:text-cream-50">
          <ArrowLeft size={15} />
          Voir le site
        </a>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10 sm:px-8">
        <form onSubmit={addProduct} className="border border-bordeaux-900/10 bg-cream-50 p-6 shadow-sm">
          <h2 className="font-display text-xl uppercase">Ajouter un produit</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-bordeaux-700">Nom *</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full border border-bordeaux-900/20 bg-cream-100 px-3 py-2.5 text-sm outline-none focus:border-gold-600" /></label>
            <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-bordeaux-700">Catégorie *</span>
              <input value={category} onChange={(e) => setCategory(e.target.value)} list="admin-categories" className="mt-1.5 w-full border border-bordeaux-900/20 bg-cream-100 px-3 py-2.5 text-sm outline-none focus:border-gold-600" />
              <datalist id="admin-categories">{[...new Set(products.map((p) => p.category))].map((c) => <option key={c} value={c} />)}</datalist></label>
            <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-bordeaux-700">Prix (MAD)</span>
              <input value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" placeholder="Laisser vide = à confirmer" className="mt-1.5 w-full border border-bordeaux-900/20 bg-cream-100 px-3 py-2.5 text-sm outline-none focus:border-gold-600" /></label>
            <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-bordeaux-700">Prix mini (MAD)</span>
              <input value={miniPrice} onChange={(e) => setMiniPrice(e.target.value)} inputMode="decimal" className="mt-1.5 w-full border border-bordeaux-900/20 bg-cream-100 px-3 py-2.5 text-sm outline-none focus:border-gold-600" /></label>
            <label className="block sm:col-span-2"><span className="text-xs font-bold uppercase tracking-wider text-bordeaux-700">Description</span>
              <input value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1.5 w-full border border-bordeaux-900/20 bg-cream-100 px-3 py-2.5 text-sm outline-none focus:border-gold-600" /></label>
          </div>
          {formError && <p className="mt-4 border-l-2 border-red-600 bg-red-50 px-4 py-2 text-sm text-red-700">{formError}</p>}
          <button type="submit" className="mt-5 bg-bordeaux-800 px-6 py-3 text-sm font-bold text-cream-50 transition hover:bg-bordeaux-700">Ajouter au catalogue</button>
        </form>

        <h2 className="mt-12 font-display text-xl uppercase">Catalogue ({products.length})</h2>
        {loading && <p className="mt-4 text-sm text-bordeaux-900/60">Chargement…</p>}
        {loadError && <p className="mt-4 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-700">{loadError}</p>}
        {!loading && !loadError && products.length === 0 && <p className="mt-4 text-sm text-bordeaux-900/60">Aucun produit pour l'instant. Ajoutez votre première gourmandise ci-dessus.</p>}

        <div className="mt-6 space-y-8">
          {Object.entries(grouped).map(([cat, rows]) => (
            <div key={cat}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">{cat}</p>
              <div className="mt-3 divide-y divide-bordeaux-900/10 border border-bordeaux-900/10 bg-cream-50">
                {rows.map((row) => (
                  <div key={row.id} className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors ${row.available ? '' : 'bg-red-50/60'}`}>
                    <div className="min-w-0">
                      <p className={`truncate font-semibold ${row.available ? '' : 'text-bordeaux-900/50'}`}>{row.name}</p>
                      <p className="text-xs text-bordeaux-900/55">
                        {row.price !== null ? `${row.price} MAD` : 'Prix à confirmer'}
                        {row.mini_price !== null ? ` · mini ${row.mini_price} MAD` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${row.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
                        {row.available ? 'Disponible' : 'Indisponible'}
                      </span>
                      <button onClick={() => toggleAvailable(row)} className="border border-bordeaux-900/20 px-3 py-1.5 text-xs font-bold text-bordeaux-800 transition hover:bg-bordeaux-800 hover:text-cream-50">
                        {row.available ? 'Marquer indisponible' : 'Marquer disponible'}
                      </button>
                      <button onClick={() => removeProduct(row)} className="border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-600 hover:text-white">Supprimer</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
