import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Heart, Leaf, Star } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'À Propos — La Favorite' },
      { name: 'description', content: 'Découvrez l\'histoire de La Favorite, restaurant chic au cœur de Lomé.' },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const values = [
    { icon: Heart, title: 'Chaleur Humaine', text: 'Un accueil sincère pour chaque client' },
    { icon: Leaf, title: 'Fraîcheur Garantie', text: 'Des produits locaux sélectionnés chaque matin' },
    { icon: Star, title: 'Excellence', text: 'Un service de qualité, sans compromis' },
  ];
  const team = [
    { name: 'Chef Principal', role: 'Cuisine' },
    { name: 'Manager', role: 'Direction' },
    { name: 'Barman', role: 'Bar & Cocktails' },
  ];
  return (
    <PageTransition>
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80')` }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.4), rgba(139,35,50,0.85))' }} />
        <div className="relative text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>Notre Histoire</h1>
          <p className="text-lg italic" style={{ color: 'var(--gold)' }}>Là où chaque client est un privilégié</p>
        </div>
      </section>

      <section className="py-24" style={{ background: 'var(--cream)' }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
              Bienvenue chez vous — en mieux
            </h2>
            <p className="text-lg leading-relaxed opacity-85">
              La Favorite est née d'un rêve simple : créer le restaurant où chacun se sent privilégié.
              Niché à Agoe Cacaveli, au cœur de Lomé, nous avons ouvert nos portes pour offrir une cuisine
              authentique mêlant les saveurs du Togo et les influences internationales. Chaque plat est
              préparé avec passion, chaque verre servi avec le sourire. Bienvenue chez vous — en mieux.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="aspect-[4/5] rounded-2xl overflow-hidden" style={{ border: '2px solid var(--gold)' }}
          >
            <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80" alt="Chef La Favorite" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ background: 'white' }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-4xl font-bold mb-14" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
            Nos Valeurs
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center p-8 rounded-2xl" style={{ background: 'var(--cream)', border: '1px solid var(--gold)' }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'var(--bordeaux)' }}>
                  <v.icon size={28} style={{ color: 'var(--gold)' }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>{v.title}</h3>
                <p className="opacity-75">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-center text-4xl font-bold mb-14" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
            Notre Équipe
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center bg-white rounded-2xl p-6" style={{ border: '1px solid var(--gold)' }}
              >
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=8B2332&color=F9F4E8&size=200&bold=true`}
                  alt={t.name} className="w-24 h-24 rounded-full mx-auto mb-4" />
                <h3 className="font-bold text-lg" style={{ color: 'var(--bordeaux)', fontFamily: 'var(--font-display)' }}>{t.name}</h3>
                <p className="text-sm opacity-75">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
