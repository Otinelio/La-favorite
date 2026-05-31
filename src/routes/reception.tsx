import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { ReceiptText, Banknote, TrendingUp, UtensilsCrossed, Clock } from 'lucide-react';
import { PinEntry } from '@/components/PinEntry';
import { ordersStore, type Order, type OrderStatus } from '@/store/ordersStore';

export const Route = createFileRoute('/reception')({
  component: ReceptionPage,
});

const STATUS_COLORS: Record<OrderStatus, string> = {
  'En attente': '#f59e0b',
  'En préparation': '#3b82f6',
  'Servi': '#16a34a',
  'Annulé': '#dc2626',
};

function ReceptionPage() {
  const [ok, setOk] = useState(false);
  if (!ok) return <PinEntry pin="9999" title="Accès Réception" onSuccess={() => setOk(true)} />;
  return <Dashboard />;
}

function chime() {
  try {
    const Ctx = (window as any).AudioContext || (window as any).webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 880;
    o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    o.start(); o.stop(ctx.currentTime + 0.4);
  } catch {}
}

function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'Toutes' | OrderStatus>('Toutes');
  const [now, setNow] = useState(new Date());
  const lastIds = useRef<Set<string>>(new Set());

  useEffect(() => {
    const tick = () => {
      const list = ordersStore.list();
      const ids = new Set(list.map((o) => o.id));
      if (lastIds.current.size > 0) {
        for (const id of ids) if (!lastIds.current.has(id)) chime();
      }
      lastIds.current = ids;
      setOrders(list);
    };
    tick();
    const id = setInterval(tick, 5000);
    const clock = setInterval(() => setNow(new Date()), 1000);
    return () => { clearInterval(id); clearInterval(clock); };
  }, []);

  const today = new Date().toDateString();
  const todays = orders.filter((o) => new Date(o.time).toDateString() === today && o.status !== 'Annulé');
  const totalRev = todays.reduce((s, o) => s + o.total, 0);
  const avg = todays.length ? Math.round(totalRev / todays.length) : 0;
  const top = useMemo(() => {
    const counts: Record<string, number> = {};
    todays.forEach((o) => o.items.forEach((i) => { counts[i.name] = (counts[i.name] || 0) + i.qty; }));
    const arr = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return arr[0]?.[0] || '—';
  }, [todays]);

  const visible = orders.filter((o) => filter === 'Toutes' || o.status === filter);

  const updateStatus = (id: string, s: OrderStatus) => {
    ordersStore.updateStatus(id, s);
    setOrders(ordersStore.list());
  };

  return (
    <div className="min-h-screen p-5" style={{ background: 'var(--cream)' }}>
      <header className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
            La Favorite — Réception
          </h1>
          <p className="text-sm opacity-70">{now.toLocaleDateString('fr-FR', { dateStyle: 'full' })}</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }}>
          <Clock size={16} /> {now.toLocaleTimeString('fr-FR')}
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Stat icon={ReceiptText} label="Commandes" value={todays.length.toString()} />
        <Stat icon={Banknote} label="Revenu" value={`${totalRev.toLocaleString('fr-FR')} F`} />
        <Stat icon={TrendingUp} label="Panier moyen" value={`${avg.toLocaleString('fr-FR')} F`} />
        <Stat icon={UtensilsCrossed} label="Top plat" value={top} />
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {(['Toutes', 'En attente', 'En préparation', 'Servi'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f as any)}
            className="px-4 py-2 rounded-full text-sm font-semibold"
            style={{
              background: filter === f ? 'var(--bordeaux)' : 'white',
              color: filter === f ? 'var(--cream)' : 'var(--charcoal)',
              border: '1px solid var(--gold)',
            }}>{f}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visible.length === 0 && <p className="opacity-60 col-span-full text-center py-10">Aucune commande</p>}
        {visible.map((o) => (
          <motion.div key={o.id}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-5"
            style={{ border: `2px solid ${o.status === 'En attente' ? 'var(--gold)' : 'var(--border)'}` }}>
            <div className="flex justify-between items-start mb-3">
              <span className="px-3 py-1 rounded-full text-sm font-bold" style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }}>
                Table {o.tableNumber}
              </span>
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: STATUS_COLORS[o.status] }} />
                {o.status}
              </div>
            </div>
            <p className="font-bold">{o.customerName}</p>
            <p className="text-xs opacity-60 mb-3">{new Date(o.time).toLocaleTimeString('fr-FR')}</p>
            <ul className="text-sm space-y-1 mb-3">
              {o.items.map((i, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>{i.name} x{i.qty}</span>
                  <span className="opacity-70">{(i.price * i.qty).toLocaleString('fr-FR')} F</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t pt-2 font-bold mb-3">
              <span>Total</span>
              <span style={{ color: 'var(--bordeaux)' }}>{o.total.toLocaleString('fr-FR')} F</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => updateStatus(o.id, 'En préparation')} className="text-xs px-3 py-1.5 rounded-full" style={{ background: '#3b82f6', color: 'white' }}>En préparation</button>
              <button onClick={() => updateStatus(o.id, 'Servi')} className="text-xs px-3 py-1.5 rounded-full" style={{ background: '#16a34a', color: 'white' }}>Servi</button>
              <button onClick={() => updateStatus(o.id, 'Annulé')} className="text-xs px-3 py-1.5 rounded-full" style={{ background: '#dc2626', color: 'white' }}>Annuler</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="bg-white rounded-2xl p-4 flex items-center gap-3" style={{ border: '1px solid var(--gold)' }}>
      <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: 'var(--bordeaux)' }}>
        <Icon size={20} style={{ color: 'var(--gold)' }} />
      </div>
      <div className="min-w-0">
        <p className="text-xs opacity-60 uppercase">{label}</p>
        <p className="font-bold truncate" style={{ color: 'var(--bordeaux)' }}>{value}</p>
      </div>
    </div>
  );
}
