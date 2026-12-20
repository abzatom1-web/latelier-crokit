import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, LogIn } from 'lucide-react';
import { supabase, type ProductRow } from '../lib/supabase';

const ADMIN_EMAIL = 'admin@crokit.app';

export function AdminApp() {
  const [checking, setChecking] = useState(true);
  const [session, setSession] = useState<boolean>(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) { setChecking(false); return; }
    supabase.auth.getSession().then(({ data }) => {
      setSession(Boolean(data.session));
      setChecking(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(Boolean(s));
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!supabase) {
      setError('Connexion à la base indisponible. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans les réglages Vercel puis redéployez.');
      return;
    }
    setBusy(true);
    const { error } = await supabase!.auth.signInWithPassword({ email, password });
    if (error) { setError('Identifiants incorrects. Réessayez.'); setBusy(false); return; }
    const { data: userData } = await supabase!.auth.getUser();
    if (userData.user?.email !== ADMIN_EMAIL) {
      await supabase!.auth.signOut();
      setError('Accès réservé au propriétaire.');
      setBusy(false);
      return;
    }
    setBusy(false);
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bordeaux-950 text-cream-50">
        <p className="text-sm uppercase tracking-[0.2em] text-gold-300">Chargement…</p>
      </div>
    );
  }

  if (session) return <AdminPanel onSignOut={() => supabase!.auth.signOut()} />;

  return (
    <div className="flex min-h-screen items-center justify-center bg-bordeaux-950 px-6 text-cream-50">
      <motion.form
        onSubmit={signIn}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm border border-gold-300/30 bg-bordeaux-900 p-8 shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <Lock size={20} className="text-gold-300" />
          <h1 className="font-display text-3xl uppercase tracking-tight">Admin</h1>
        </div>
        <p className="mt-2 text-sm text-cream-200/60">Atelier Crok'it — accès réservé.</p>

        <label className="mt-6 block">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full border border-cream-50/20 bg-bordeaux-950/40 px-4 py-3 text-sm text-cream-50 outline-none transition focus:border-gold-300"
          />
        </label>
        <label className="mt-4 block">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Mot de passe</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full border border-cream-50/20 bg-bordeaux-950/40 px-4 py-3 text-sm text-cream-50 outline-none transition focus:border-gold-300"
          />
        </label>

        {error && <p className="mt-4 border-l-2 border-red-500 bg-red-500/10 px-4 py-2 text-sm text-red-300">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="mt-6 flex w-full items-center justify-center gap-2 bg-gold-300 px-5 py-3.5 text-sm font-bold text-bordeaux-900 transition hover:bg-gold-200 disabled:opacity-50"
        >
          <LogIn size={17} />
          {busy ? 'Connexion…' : 'Se connecter'}
        </button>
      </motion.form>
    </div>
  );
}

function AdminPanel({ onSignOut }: { onSignOut: () => void }) {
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
    const parsedPrice = price.trim() === '' ? null : Number(price.replace(',', '.'));
    const parsedMini = miniPrice.trim() === '' ? null : Number(miniPrice.replace(',', '.'));
    if (!name.trim() || !category.trim()) { setFormError('Le nom et la catégorie sont obligatoires.'); return; }
    if (parsedPrice !== null && (Number.isNaN(parsedPrice) || parsedPrice < 0)) { setFormError('Prix invalide.'); return; }
    if (parsedMini !== null && (Number.isNaN(parsedMini) || parsedMini < 0)) { setFormError('Prix mini invalide.'); return; }

    const { error } = await supabase!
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
        <div className="flex items-center gap-3">
          <a href="/" className="hidden text-sm font-semibold text-bordeaux-700 underline-offset-4 hover:underline sm:inline">Voir le site</a>
          <button onClick={onSignOut} className="border border-bordeaux-700 px-4 py-2 text-sm font-bold text-bordeaux-800 transition hover:bg-bordeaux-700 hover:text-cream-50">Déconnexion</button>
        </div>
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
        {!loading && products.length === 0 && <p className="mt-4 text-sm text-bordeaux-900/60">Aucun produit pour l'instant. Ajoutez votre première gourmandise ci-dessus.</p>}

        <div className="mt-6 space-y-8">
          {Object.entries(grouped).map(([cat, rows]) => (
            <div key={cat}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">{cat}</p>
              <div className="mt-3 divide-y divide-bordeaux-900/10 border border-bordeaux-900/10 bg-cream-50">
                {rows.map((row) => (
                  <div key={row.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{row.name}</p>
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
