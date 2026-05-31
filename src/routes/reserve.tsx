import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Phone, Clock } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { waLink, PHONE_DISPLAY } from '@/lib/whatsapp';

export const Route = createFileRoute('/reserve')({
  head: () => ({
    meta: [
      { title: 'Réservation — La Favorite' },
      { name: 'description', content: 'Réservez votre table à La Favorite, Agoe Cacaveli, Lomé.' },
    ],
  }),
  component: ReservePage,
});

function ReservePage() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '2', requests: '' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour La Favorite, je souhaite faire une reservation:\nNom: ${form.name}\nTelephone: ${form.phone}\nDate: ${form.date}\nHeure: ${form.time}\nNombre de personnes: ${form.guests}\nDemandes speciales: ${form.requests || 'aucune'}\nMerci!`;
    window.open(waLink(msg), '_blank');
  };

  const times: string[] = [];
  for (let h = 9; h < 24; h++) for (const m of [0, 30]) times.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);

  return (
    <PageTransition>
      <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&w=2000&q=80')` }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.4), rgba(139,35,50,0.9))' }} />
        <div className="relative text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>Réservez Votre Expérience</h1>
          <p className="text-lg md:text-xl italic" style={{ color: 'var(--gold)' }}>Une table vous attend dans votre restaurant préféré de Lomé</p>
        </div>
      </section>

      <section className="py-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.form
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            onSubmit={submit}
            className="bg-white rounded-2xl p-8 md:p-10 shadow-xl space-y-5"
            style={{ border: '1px solid var(--gold)' }}
          >
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
              <CalendarDays size={28} style={{ color: 'var(--gold)' }} /> Détails de la réservation
            </h2>
            <input required placeholder="Nom complet" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-3 rounded-lg border" />
            <input required placeholder="Téléphone (+228...)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full p-3 rounded-lg border" />
            <div className="grid md:grid-cols-3 gap-4">
              <input required type="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="p-3 rounded-lg border" />
              <select required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="p-3 rounded-lg border">
                <option value="">Heure</option>
                {times.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <input type="number" min="1" max="20" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="p-3 rounded-lg border" placeholder="Personnes" />
            </div>
            <textarea rows={3} placeholder="Demandes spéciales (optionnel)" value={form.requests} onChange={(e) => setForm({ ...form, requests: e.target.value })} className="w-full p-3 rounded-lg border" />
            <button type="submit" className="btn-gold w-full justify-center">Confirmer via WhatsApp</button>
          </motion.form>

          <div className="text-center mt-10 space-y-2">
            <p className="opacity-75">Ou appelez-nous directement</p>
            <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 text-xl font-bold" style={{ color: 'var(--bordeaux)' }}>
              <Phone size={20} style={{ color: 'var(--gold)' }} /> {PHONE_DISPLAY}
            </a>
            <p className="text-sm opacity-75 flex items-center justify-center gap-2 mt-2">
              <Clock size={14} /> Ouvert tous les jours · 09h00 – 01h00
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
