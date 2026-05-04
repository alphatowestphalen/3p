import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'loading'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      await fetch('https://famous.ai/api/crm/69f873408fd45a6c5a6186ff/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'footer-signup',
          tags: ['newsletter', '3p-guesthouse'],
        }),
      });
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3500);
    } catch {
      setStatus('idle');
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold">
                3P
              </div>
              <span className="text-white font-bold text-lg">3P Guest House</span>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              Votre havre de paix au cœur d'Ambalavao. Piscine, Pêche & Pétanque dans un cadre naturel exceptionnel.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-emerald-400 transition">Accueil</Link></li>
              <li><Link to="/chambres" className="hover:text-emerald-400 transition">Chambres</Link></li>
              <li><Link to="/activites" className="hover:text-emerald-400 transition">Activités</Link></li>
              <li><Link to="/decouvrir" className="hover:text-emerald-400 transition">Découvrir Ambalavao</Link></li>
              <li><Link to="/galerie" className="hover:text-emerald-400 transition">Galerie</Link></li>
              <li><Link to="/reservation" className="hover:text-emerald-400 transition">Réservation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-emerald-400 shrink-0" />
                <span>Ambalavao Tsienimparihy 303<br />Fianarantsoa, Madagascar</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-emerald-400 shrink-0" />
                <a href="tel:+261340000000" className="hover:text-emerald-400 transition">+261 34 00 000 00</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-emerald-400 shrink-0" />
                <a href="mailto:contact@3p-guesthouse.mg" className="hover:text-emerald-400 transition">contact@3p-guesthouse.mg</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-stone-400 mb-3">Recevez nos offres et nouveautés.</p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white placeholder-stone-500 text-sm focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 rounded-lg transition disabled:opacity-60"
              >
                {status === 'loading' ? '...' : status === 'success' ? 'Merci !' : 'S\'abonner'}
              </button>
            </form>
            <div className="flex gap-3 mt-4">
              <a href="#" aria-label="Facebook" className="w-9 h-9 bg-stone-800 hover:bg-emerald-600 rounded-full flex items-center justify-center transition">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 bg-stone-800 hover:bg-emerald-600 rounded-full flex items-center justify-center transition">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} 3P Guest House. Tous droits réservés.</p>
          <p>Fait avec passion à Ambalavao, Madagascar 🇲🇬</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
