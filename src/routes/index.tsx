import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ChevronsDown, Clock, Truck, UtensilsCrossed, Star, Sparkles, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PageTransition } from '@/components/PageTransition';
import { DishCard } from '@/components/DishCard';
import { MENU } from '@/lib/menuData';
import { waLink, PHONE_DISPLAY, ADDRESS } from '@/lib/whatsapp';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'La Favorite — Bar Restaurant à Lomé, Togo' },
      { name: 'description', content: 'Cuisine locale, grillades, cocktails dans un cadre chic à Agoe Cacaveli, Lomé.' },
    ],
  }),
  component: HomePage,
});

const featured = ['l2', 'g1', 'p1', 'co1'].map((id) => MENU.find((m) => m.id === id)!);

function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Highlights />
      <MenuTeaser />
      <Ambiance />
      <JeudiBanner />
      <ReserveCTA />
      <Testimonials />
      <MapSection />
    </PageTransition>
  );
}

function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80')` }}
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(139,35,50,0.85) 100%)' }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <p className="uppercase tracking-[0.4em] text-xs md:text-sm mb-6" style={{ color: 'var(--gold)' }}>Bar · Restaurant · Lomé</p>
        <h1 className="text-6xl md:text-8xl font-black mb-6 text-white" style={{ fontFamily: 'var(--font-display)' }}>La Favorite</h1>
        <p className="text-xl md:text-2xl italic mb-10" style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)' }}>
          Là où chaque client est un privilégié
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/menu" className="btn-gold">Voir le Menu</Link>
          <Link to="/reserve" className="btn-outline-cream">Réserver une Table</Link>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <ChevronsDown size={32} className="pulse-arrow" style={{ color: 'var(--gold)' }} />
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    { icon: Clock, label: 'Ouvert 9h – 1h' },
    { icon: Truck, label: 'Livraison disponible' },
    { icon: UtensilsCrossed, label: 'Cuisine locale & internationale' },
    { icon: Star, label: 'Cadre convivial' },
  ];
  return (
    <section className="py-12" style={{ background: 'var(--cream)', borderTop: '3px solid var(--gold)' }}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center flex flex-col items-center gap-3"
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: 'var(--bordeaux)' }}>
              <Icon size={24} style={{ color: 'var(--gold)' }} />
            </div>
            <p className="font-semibold text-sm md:text-base">{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function MenuTeaser() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: 'var(--cream)' }}>
      <div className="wax-pattern absolute inset-0" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--bordeaux)', fontFamily: 'var(--font-display)' }}>
            Nos Spécialités
          </h2>
          <p className="text-lg opacity-75 max-w-2xl mx-auto">
            Un voyage culinaire entre saveurs locales et plats internationaux
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <DishCard item={item} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/menu" className="btn-gold">Voir tout le menu</Link>
        </div>
      </div>
    </section>
  );
}

function Ambiance() {
  const images = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=70',
    'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=900&q=70',
  ];
  return (
    <section className="py-24" style={{ background: 'white' }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--bordeaux)', fontFamily: 'var(--font-display)' }}>
            Notre Ambiance
          </h2>
          <p className="italic text-lg opacity-75">Un cadre chic et chaleureux, comme chez soi — mais en mieux.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-4">
          {images.map((src, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="aspect-[4/5] overflow-hidden rounded-2xl"
              style={{ border: '1px solid var(--gold)' }}
            >
              <img src={src} alt="Ambiance La Favorite" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JeudiBanner() {
  return (
    <section className="relative py-10 overflow-hidden" style={{ background: 'var(--bordeaux)' }}>
      <div className="wax-pattern absolute inset-0" />
      <div className="relative max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
        <Sparkles size={32} style={{ color: 'var(--gold)' }} />
        <p className="text-lg md:text-xl font-semibold" style={{ color: 'var(--cream)' }}>
          <span className="shimmer-text font-bold">Chaque Jeudi · Les Dames à l'honneur</span> — 2 consommations achetées, la 3ème offerte
        </p>
      </div>
    </section>
  );
}

function ReserveCTA() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '2' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Nouvelle reservation - La Favorite\nNom: ${form.name}\nTelephone: ${form.phone}\nDate: ${form.date}\nHeure: ${form.time}\nNombre de personnes: ${form.guests}\nMerci!`;
    window.open(waLink(msg), '_blank');
  };
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: 'var(--olive)' }}>
      <div className="wax-pattern absolute inset-0" style={{ opacity: 0.04 }} />
      <div className="relative max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: 'var(--cream)', fontFamily: 'var(--font-display)' }}>
            Réservez Votre Table
          </h2>
          <p className="text-lg" style={{ color: 'var(--cream)' }}>Assurez-vous une place dans votre restaurant préféré à Lomé</p>
        </motion.div>
        <form onSubmit={submit} className="bg-white rounded-2xl p-6 md:p-8 grid md:grid-cols-2 gap-4 shadow-2xl">
          <input required placeholder="Votre nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="p-3 rounded-lg border md:col-span-2" />
          <input required placeholder="+228..." value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="p-3 rounded-lg border" />
          <input type="number" min="1" max="20" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="p-3 rounded-lg border" placeholder="Nombre de personnes" />
          <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="p-3 rounded-lg border" />
          <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="p-3 rounded-lg border" />
          <button type="submit" className="btn-gold md:col-span-2 justify-center">Envoyer la réservation</button>
        </form>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: 'Kossi A.', text: 'Un service impeccable et une cuisine délicieuse. Le poulet braisé est à tomber !' },
    { name: 'Afi M.', text: 'Mon endroit préféré à Lomé pour les soirées entre amis. Ambiance et cocktails au top.' },
    { name: 'Jean-Pierre D.', text: 'Cadre chic, accueil chaleureux. La Favorite mérite vraiment son nom.' },
  ];
  return (
    <section className="py-24" style={{ background: 'var(--cream)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-14" style={{ color: 'var(--bordeaux)', fontFamily: 'var(--font-display)' }}>
          Ils nous aiment
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-2xl p-6" style={{ border: '1px solid var(--gold)' }}
            >
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={18} fill="var(--gold)" stroke="var(--gold)" />
                ))}
              </div>
              <p className="italic opacity-80 mb-4">"{r.text}"</p>
              <p className="font-bold" style={{ color: 'var(--bordeaux)' }}>{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="py-20" style={{ background: 'white' }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-3" style={{ color: 'var(--bordeaux)', fontFamily: 'var(--font-display)' }}>
          Nous Trouver
        </h2>
        <p className="text-center opacity-75 mb-10 flex items-center justify-center gap-2"><MapPin size={18} style={{ color: 'var(--gold)' }} /> {ADDRESS}</p>
        <div className="rounded-2xl overflow-hidden" style={{ border: '2px solid var(--gold)' }}>
          <iframe
            title="La Favorite map"
            src="https://www.google.com/maps?q=Agoe+Cacaveli+Lome+Togo&output=embed"
            className="w-full h-[400px] border-0"
            loading="lazy"
          />
        </div>
        <p className="text-center mt-6 opacity-75">Appelez-nous : <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`} className="font-bold" style={{ color: 'var(--bordeaux)' }}>{PHONE_DISPLAY}</a></p>
      </div>
    </section>
  );
}
