import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, MessageCircle, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/store/cartStore';
import { formatFCFA } from '@/lib/menuData';
import { waLink } from '@/lib/whatsapp';

export function CartDrawer() {
  const { items, isOpen, close, setQty, total, clear } = useCart();
  const [mode, setMode] = useState<'Livraison' | 'A emporter' | 'Sur place'>('Sur place');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const send = () => {
    if (items.length === 0) return;
    const lines = items.map((i) => `${i.name} x${i.qty} - ${formatFCFA(i.price * i.qty)}`).join('\n');
    const msg = `Bonjour La Favorite, je souhaite commander:\n${lines}\nTotal: ${formatFCFA(total())}\nMode: ${mode}\nNom: ${name}\nTelephone: ${phone}${mode === 'Livraison' ? `\nAdresse: ${address}` : ''}`;
    window.open(waLink(msg), '_blank');
    clear();
    close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-black/50 z-[60]"
          />
          <motion.aside
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] flex flex-col"
            style={{ background: 'var(--cream)' }}
          >
            <header className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'var(--gold)' }}>
              <h2 className="text-2xl font-bold flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
                <ShoppingCart size={22} /> Mon Panier
              </h2>
              <button onClick={close} className="p-1"><X size={26} /></button>
            </header>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {items.length === 0 && (
                <p className="text-center opacity-60 mt-10">Votre panier est vide</p>
              )}
              {items.map((i) => (
                <div key={i.id} className="bg-white rounded-xl p-4 flex items-center justify-between gap-3" style={{ border: '1px solid var(--border)' }}>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{i.name}</p>
                    <p className="text-sm" style={{ color: 'var(--gold)' }}>{formatFCFA(i.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="w-7 h-7 rounded-full border flex items-center justify-center"><Minus size={14} /></button>
                    <span className="w-6 text-center font-semibold">{i.qty}</span>
                    <button onClick={() => setQty(i.id, i.qty + 1)} className="w-7 h-7 rounded-full border flex items-center justify-center"><Plus size={14} /></button>
                  </div>
                </div>
              ))}

              {items.length > 0 && (
                <div className="pt-4 space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {(['Sur place', 'A emporter', 'Livraison'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMode(m)}
                        className="text-xs py-2 px-2 rounded-full font-semibold transition-colors"
                        style={{
                          background: mode === m ? 'var(--bordeaux)' : 'transparent',
                          color: mode === m ? 'var(--cream)' : 'var(--charcoal)',
                          border: `1.5px solid ${mode === m ? 'var(--bordeaux)' : 'var(--gold)'}`,
                        }}
                      >{m}</button>
                    ))}
                  </div>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom" className="w-full p-3 rounded-lg border bg-white" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Téléphone (+228...)" className="w-full p-3 rounded-lg border bg-white" />
                  {mode === 'Livraison' && (
                    <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Adresse de livraison" className="w-full p-3 rounded-lg border bg-white" />
                  )}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <footer className="p-5 border-t" style={{ borderColor: 'var(--gold)' }}>
                <div className="flex justify-between mb-3">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-xl" style={{ color: 'var(--bordeaux)' }}>{formatFCFA(total())}</span>
                </div>
                <button onClick={send} className="btn-gold w-full justify-center">
                  <MessageCircle size={18} /> Commander via WhatsApp
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
