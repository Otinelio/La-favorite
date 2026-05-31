import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { useState, useMemo, useEffect } from 'react';
import { ShoppingCart, QrCode } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { DishCard } from '@/components/DishCard';
import { MENU, CATEGORIES } from '@/lib/menuData';
import { useCart } from '@/store/cartStore';

export const Route = createFileRoute('/menu')({
  head: () => ({
    meta: [
      { title: 'Menu — La Favorite Lomé' },
      { name: 'description', content: 'Découvrez notre carte complète : plats locaux, grillades, cocktails et bien plus.' },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const items = useMemo(() => MENU.filter((m) => m.category === active), [active]);
  const itemCount = useCart((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const openCart = useCart((s) => s.open);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <PageTransition>
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80')` }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.4), rgba(139,35,50,0.85))' }} />
        <div className="relative text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>Notre Menu</h1>
          <p className="text-lg md:text-xl italic" style={{ color: 'var(--gold)' }}>Cuisine locale, internationale, cocktails & bières</p>
        </div>
      </section>

      <div className={`sticky top-[72px] z-40 transition-all ${sticky ? 'shadow-lg' : ''}`} style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-4 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className="px-4 py-2 text-sm font-semibold whitespace-nowrap relative transition-colors"
                style={{ color: active === c.id ? 'var(--bordeaux)' : 'var(--charcoal)' }}
              >
                {c.label}
                {active === c.id && (
                  <motion.span layoutId="menu-tab" className="absolute -bottom-1 left-2 right-2 h-[3px] rounded-full" style={{ background: 'var(--gold)' }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item, i) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <DishCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8" style={{ background: 'var(--bordeaux)' }}>
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-center gap-3 text-center" style={{ color: 'var(--cream)' }}>
          <QrCode size={24} style={{ color: 'var(--gold)' }} />
          <p className="text-sm md:text-base">Vous êtes en salle ? Scannez le QR de votre table pour commander directement.</p>
        </div>
      </section>

      {itemCount > 0 && (
        <button onClick={openCart}
          className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center"
          style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }}
        >
          <ShoppingCart size={24} />
          <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center" style={{ background: 'var(--gold)', color: 'var(--bordeaux)' }}>{itemCount}</span>
        </button>
      )}
    </PageTransition>
  );
}
