import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, Video, Facebook } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { ADDRESS, EMAIL, PHONE_DISPLAY, waLink } from '@/lib/whatsapp';

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact — La Favorite Lomé' },
      { name: 'description', content: 'Adresse, téléphone, horaires de La Favorite à Agoe Cacaveli, Lomé.' },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=Message de ${form.name}&body=${encodeURIComponent(form.message + '\n\nDe: ' + form.email)}`;
  };
  return (
    <PageTransition>
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center" style={{ background: 'var(--bordeaux)' }}>
        <div className="wax-pattern absolute inset-0" />
        <div className="relative text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Nous Trouver</h1>
          <p className="mt-3 italic" style={{ color: 'var(--gold)' }}>À votre service tous les jours</p>
        </div>
      </section>

      <section className="py-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>Informations</h2>
            <Info icon={MapPin} label="Adresse">{ADDRESS}</Info>
            <Info icon={Phone} label="Téléphone"><a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}>{PHONE_DISPLAY}</a></Info>
            <Info icon={Mail} label="Email"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></Info>
            <Info icon={Clock} label="Horaires">Tous les jours · 09h00 – 01h00</Info>

            <div className="flex flex-wrap gap-3 pt-4">
              <a href={waLink('Bonjour La Favorite,')} target="_blank" rel="noreferrer" className="btn-gold">
                <MessageCircle size={18} /> WhatsApp
              </a>
              <a href="https://tiktok.com/@la.favorite228" target="_blank" rel="noreferrer" className="btn-bordeaux">
                <Video size={18} /> TikTok
              </a>
              <a href="https://facebook.com/lafavoritebarresto" target="_blank" rel="noreferrer" className="btn-bordeaux">
                <Facebook size={18} /> Facebook
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="rounded-2xl overflow-hidden h-full min-h-[400px]" style={{ border: '2px solid var(--gold)' }}>
            <iframe title="La Favorite" src="https://www.google.com/maps?q=Agoe+Cacaveli+Lome+Togo&output=embed"
              className="w-full h-full border-0" loading="lazy" style={{ minHeight: 400 }} />
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ background: 'white' }}>
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-center text-3xl font-bold mb-8" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>
            Envoyez-nous un message
          </h2>
          <form onSubmit={submit} className="space-y-4 bg-white rounded-2xl p-8" style={{ border: '1px solid var(--gold)' }}>
            <input required placeholder="Votre nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-3 rounded-lg border" />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full p-3 rounded-lg border" />
            <textarea required rows={5} placeholder="Votre message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full p-3 rounded-lg border" />
            <button type="submit" className="btn-gold w-full justify-center">Envoyer</button>
          </form>
        </div>
      </section>
    </PageTransition>
  );
}

function Info({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--bordeaux)' }}>
        <Icon size={20} style={{ color: 'var(--gold)' }} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider font-bold opacity-60">{label}</p>
        <p className="text-base mt-1">{children}</p>
      </div>
    </div>
  );
}
