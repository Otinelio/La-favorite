import { Link } from '@tanstack/react-router';
import { MapPin, Phone, Clock, Mail, Facebook, Video, Crown } from 'lucide-react';
import { PHONE_DISPLAY, EMAIL, ADDRESS } from '@/lib/whatsapp';

export function Footer() {
  return (
    <footer style={{ background: 'var(--bordeaux)', color: 'var(--cream)' }} className="relative overflow-hidden">
      <div className="wax-pattern absolute inset-0" />
      <div className="relative max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src="/logo_LaFavorite.png"
              alt="Logo La Favorite"
              className="h-24 w-auto rounded-md border border-white/20 bg-white/5"
            />
          </div>
          <p className="italic text-sm opacity-90" style={{ color: 'var(--gold)' }}>
            Là où chaque client est un privilégié
          </p>
          <p className="text-sm mt-4 opacity-80">Bar · Restaurant · Lounge</p>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}>Liens rapides</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Accueil</Link></li>
            <li><Link to="/menu" className="hover:underline">Menu</Link></li>
            <li><Link to="/reserve" className="hover:underline">Réservation</Link></li>
            <li><Link to="/about" className="hover:underline">À Propos</Link></li>
            <li><Link to="/gallery" className="hover:underline">Galerie</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}>Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={18} style={{ color: 'var(--gold)' }} className="shrink-0 mt-0.5" /><span>{ADDRESS}</span></li>
            <li className="flex gap-3"><Phone size={18} style={{ color: 'var(--gold)' }} /><a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}>{PHONE_DISPLAY}</a></li>
            <li className="flex gap-3"><Mail size={18} style={{ color: 'var(--gold)' }} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li className="flex gap-3"><Clock size={18} style={{ color: 'var(--gold)' }} /><span>Tous les jours · 09h00 – 01h00</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}>Suivez-nous</h4>
          <div className="flex gap-4">
            <a href="https://www.tiktok.com/@la.favorite228" target="_blank" rel="noreferrer" aria-label="TikTok" className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-white/10" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}>
              <Video size={18} />
            </a>
            <a href="https://facebook.com/lafavoritebarresto" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors hover:bg-white/10" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}>
              <Facebook size={18} />
            </a>
          </div>
          <p className="text-xs mt-6 opacity-70">TikTok: @la.favorite228</p>
        </div>
      </div>
      <div className="relative border-t border-white/10 text-center py-4 text-xs opacity-80">
        © 2025 La Favorite – Tous droits réservés
      </div>
    </footer>
  );
}
