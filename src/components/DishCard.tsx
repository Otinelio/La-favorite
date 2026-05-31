import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatFCFA, type MenuItem } from '@/lib/menuData';
import { useCart } from '@/store/cartStore';

export function DishCard({ item, onAdd }: { item: MenuItem; onAdd?: () => void }) {
  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);

  const handle = () => {
    add({ id: item.id, name: item.name, price: item.price });
    onAdd ? onAdd() : openCart();
  };

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(197,160,89,0.35)' }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl overflow-hidden flex flex-col"
      style={{ border: '1px solid var(--gold)' }}
    >
      <div className="aspect-square overflow-hidden">
        <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
          {item.name}
        </h3>
        <p className="text-sm opacity-75 mb-4 line-clamp-2 flex-1">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold" style={{ color: 'var(--gold)' }}>{formatFCFA(item.price)}</span>
          <button
            onClick={handle}
            className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold transition-all"
            style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = 'var(--bordeaux)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bordeaux)'; e.currentTarget.style.color = 'var(--cream)'; }}
          >
            <Plus size={16} /> Ajouter
          </button>
        </div>
      </div>
    </motion.div>
  );
}
