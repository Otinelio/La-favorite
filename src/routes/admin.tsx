import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { Settings, UtensilsCrossed, ReceiptText, CalendarDays, Sparkles, Trash2, Plus } from 'lucide-react';
import { PinEntry } from '@/components/PinEntry';
import { MENU, CATEGORIES, type MenuItem, formatFCFA } from '@/lib/menuData';
import { ordersStore } from '@/store/ordersStore';

export const Route = createFileRoute('/admin')({
  component: AdminPage,
});

const MENU_KEY = 'lafavorite_menu';
const PROMO_KEY = 'lafavorite_promo';
const SETTINGS_KEY = 'lafavorite_settings';

function AdminPage() {
  const [ok, setOk] = useState(false);
  if (!ok) return <PinEntry pin="9999" title="Accès Admin" onSuccess={() => setOk(true)} />;
  return <Admin />;
}

function loadMenu(): MenuItem[] {
  if (typeof window === 'undefined') return MENU;
  try { const v = localStorage.getItem(MENU_KEY); return v ? JSON.parse(v) : MENU; } catch { return MENU; }
}

function Admin() {
  type Tab = 'menu' | 'orders' | 'reservations' | 'promos' | 'settings';
  const [tab, setTab] = useState<Tab>('menu');

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
    { id: 'orders', label: 'Commandes', icon: ReceiptText },
    { id: 'reservations', label: 'Réservations', icon: CalendarDays },
    { id: 'promos', label: 'Promotions', icon: Sparkles },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: 'var(--cream)' }}>
      <aside className="md:w-64 md:min-h-screen p-5" style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }}>
        <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>La Favorite Admin</h2>
        <nav className="flex md:flex-col gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap text-left transition-colors"
              style={{ background: tab === t.id ? 'var(--gold)' : 'transparent', color: tab === t.id ? 'var(--bordeaux)' : 'var(--cream)' }}>
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 overflow-x-auto">
        {tab === 'menu' && <MenuMgmt />}
        {tab === 'orders' && <OrdersLog />}
        {tab === 'reservations' && <Reservations />}
        {tab === 'promos' && <Promos />}
        {tab === 'settings' && <SettingsPanel />}
      </main>
    </div>
  );
}

function MenuMgmt() {
  const [items, setItems] = useState<MenuItem[]>(() => loadMenu());
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<MenuItem>({ id: '', name: '', description: '', price: 0, category: 'entrees', image: '', available: true });

  useEffect(() => { localStorage.setItem(MENU_KEY, JSON.stringify(items)); }, [items]);

  const toggle = (id: string) => setItems((xs) => xs.map((x) => x.id === id ? { ...x, available: x.available === false ? true : false } : x));
  const updatePrice = (id: string, price: number) => setItems((xs) => xs.map((x) => x.id === id ? { ...x, price } : x));
  const remove = (id: string) => setItems((xs) => xs.filter((x) => x.id !== id));
  const add = () => {
    if (!form.name) return;
    setItems((xs) => [...xs, { ...form, id: 't' + Date.now() }]);
    setShowAdd(false);
    setForm({ id: '', name: '', description: '', price: 0, category: 'entrees', image: '', available: true });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>Gestion du Menu</h1>
        <button onClick={() => setShowAdd(true)} className="btn-gold text-sm"><Plus size={16} /> Ajouter</button>
      </div>
      <div className="bg-white rounded-xl overflow-hidden" style={{ border: '1px solid var(--gold)' }}>
        <table className="w-full text-sm">
          <thead style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }}>
            <tr>
              <th className="text-left p-3">Catégorie</th>
              <th className="text-left p-3">Nom</th>
              <th className="text-left p-3">Prix</th>
              <th className="text-left p-3">Disponible</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className="border-t">
                <td className="p-3">{CATEGORIES.find((c) => c.id === i.category)?.label}</td>
                <td className="p-3 font-semibold">{i.name}</td>
                <td className="p-3"><input type="number" value={i.price} onChange={(e) => updatePrice(i.id, Number(e.target.value))} className="w-24 p-1 border rounded" /></td>
                <td className="p-3"><button onClick={() => toggle(i.id)} className="text-xs px-2 py-1 rounded-full" style={{ background: i.available === false ? '#dc2626' : '#16a34a', color: 'white' }}>{i.available === false ? 'Rupture' : 'Disponible'}</button></td>
                <td className="p-3"><button onClick={() => remove(i.id)}><Trash2 size={16} style={{ color: '#dc2626' }} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--bordeaux)', fontFamily: 'var(--font-display)' }}>Nouveau plat</h3>
            <div className="space-y-3">
              <input placeholder="Nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-3 border rounded-lg" />
              <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-3 border rounded-lg" />
              <input type="number" placeholder="Prix FCFA" value={form.price || ''} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="w-full p-3 border rounded-lg" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full p-3 border rounded-lg">
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              <input placeholder="URL Image" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full p-3 border rounded-lg" />
              <button onClick={add} className="btn-gold w-full justify-center">Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OrdersLog() {
  const [orders, setOrders] = useState(() => ordersStore.list());
  useEffect(() => { const id = setInterval(() => setOrders(ordersStore.list()), 3000); return () => clearInterval(id); }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>Historique des Commandes</h1>
      <div className="bg-white rounded-xl overflow-x-auto" style={{ border: '1px solid var(--gold)' }}>
        <table className="w-full text-sm">
          <thead style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }}>
            <tr><th className="text-left p-3">Heure</th><th className="text-left p-3">Table</th><th className="text-left p-3">Client</th><th className="text-left p-3">Total</th><th className="text-left p-3">Statut</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="p-3">{new Date(o.time).toLocaleString('fr-FR')}</td>
                <td className="p-3">{o.tableNumber}</td>
                <td className="p-3">{o.customerName}</td>
                <td className="p-3 font-bold" style={{ color: 'var(--bordeaux)' }}>{formatFCFA(o.total)}</td>
                <td className="p-3">{o.status}</td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={5} className="text-center p-6 opacity-60">Aucune commande</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Reservations() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>Réservations</h1>
      <p className="opacity-70">Les réservations sont envoyées directement via WhatsApp au +228 70 75 99 99.</p>
    </div>
  );
}

function Promos() {
  const [jeudiOn, setJeudiOn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try { return JSON.parse(localStorage.getItem(PROMO_KEY) || '{"jeudi":true}').jeudi; } catch { return true; }
  });
  useEffect(() => { localStorage.setItem(PROMO_KEY, JSON.stringify({ jeudi: jeudiOn })); }, [jeudiOn]);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>Promotions</h1>
      <div className="bg-white rounded-xl p-5 flex items-center justify-between" style={{ border: '1px solid var(--gold)' }}>
        <div>
          <p className="font-bold">Jeudi des Dames</p>
          <p className="text-sm opacity-70">2 consommations achetées, la 3ème offerte</p>
        </div>
        <button onClick={() => setJeudiOn(!jeudiOn)} className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: jeudiOn ? '#16a34a' : '#dc2626', color: 'white' }}>{jeudiOn ? 'Actif' : 'Inactif'}</button>
      </div>
    </div>
  );
}

function SettingsPanel() {
  const [s, setS] = useState(() => {
    if (typeof window === 'undefined') return { phone: '+228 70 75 99 99', hours: '09h00 – 01h00', address: 'Agoe Cacaveli, Lomé' };
    try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null') || { phone: '+228 70 75 99 99', hours: '09h00 – 01h00', address: 'Agoe Cacaveli, Lomé' }; }
    catch { return { phone: '+228 70 75 99 99', hours: '09h00 – 01h00', address: 'Agoe Cacaveli, Lomé' }; }
  });
  const save = () => { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); alert('Enregistré'); };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>Paramètres</h1>
      <div className="bg-white rounded-xl p-5 space-y-3 max-w-md" style={{ border: '1px solid var(--gold)' }}>
        <label className="block"><span className="text-sm font-semibold">Téléphone</span><input value={s.phone} onChange={(e) => setS({ ...s, phone: e.target.value })} className="w-full p-3 border rounded-lg mt-1" /></label>
        <label className="block"><span className="text-sm font-semibold">Horaires</span><input value={s.hours} onChange={(e) => setS({ ...s, hours: e.target.value })} className="w-full p-3 border rounded-lg mt-1" /></label>
        <label className="block"><span className="text-sm font-semibold">Adresse</span><input value={s.address} onChange={(e) => setS({ ...s, address: e.target.value })} className="w-full p-3 border rounded-lg mt-1" /></label>
        <button onClick={save} className="btn-gold w-full justify-center">Enregistrer</button>
      </div>
    </div>
  );
}
