import React from 'react';
import { Link } from 'react-router-dom';
import { Waves, Fish, Target, ArrowRight, MapPin, Star } from 'lucide-react';
import Layout from '@/components/Layout';
import { activities, rooms } from '@/data/content';

const AppLayout: React.FC = () => {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url(https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890281609_a2b74d12.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 text-center pt-24 pb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 backdrop-blur-md rounded-full border border-white/20 mb-6">
            <MapPin size={14} />
            <span className="text-xs font-medium tracking-wide">AMBALAVAO TSIENIMPARIHY · FIANARANTSOA</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Votre havre de paix<br />
            <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
              au cœur de Madagascar
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
            Découvrez le 3P Guest House : Piscine, Pêche & Pétanque dans un cadre naturel exceptionnel,
            entre rizières et montagnes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/reservation"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold shadow-2xl hover:shadow-emerald-500/30 transition-all hover:-translate-y-1 flex items-center gap-2"
            >
              Réserver maintenant <ArrowRight size={18} />
            </Link>
            <Link
              to="/chambres"
              className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition"
            >
              Découvrir les chambres
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/80 rounded-full" />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">À propos</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 leading-tight">
              Bienvenue au 3P Guest House
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              Niché à Ambalavao, au pied des montagnes de l'Andringitra, notre maison d'hôte vous accueille
              dans un cadre authentique et chaleureux. Nous combinons le confort moderne avec l'âme malgache
              pour vous offrir une expérience inoubliable.
            </p>
            <p className="text-stone-600 leading-relaxed mb-6">
              Le nom <strong className="text-emerald-700">3P</strong> évoque nos trois plaisirs phares :
              la <strong>Piscine</strong> pour vous rafraîchir, la <strong>Pêche</strong> pour la détente,
              et la <strong>Pétanque</strong> pour la convivialité.
            </p>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="text-3xl font-bold text-emerald-700">4+</div>
                <div className="text-sm text-stone-500">Chambres confort</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-700">3</div>
                <div className="text-sm text-stone-500">Activités sur site</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-700">100%</div>
                <div className="text-sm text-stone-500">Authentique</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-emerald-200 to-teal-300 rounded-3xl rotate-3 opacity-40" />
            <img
              src="https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890430649_6cf84d2c.png"
              alt="Piscine"
              className="relative rounded-3xl shadow-2xl w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Activities preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Nos activités</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3">Profitez de chaque instant</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {activities.map((act, idx) => {
              const Icon = [Waves, Fish, Target][idx];
              return (
                <div
                  key={act.id}
                  className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
                >
                  <img src={act.image} alt={act.name} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center mb-3">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{act.name}</h3>
                    <p className="text-sm text-white/85">{act.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/activites"
              className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:gap-3 transition-all"
            >
              Voir toutes les activités <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Rooms preview */}
      <section className="py-20 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Hébergement</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3">Nos chambres</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {rooms.slice(0, 2).map((room) => (
              <div key={room.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
                <div className="overflow-hidden h-64">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-stone-900">{room.name}</h3>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={14} fill="currentColor" />
                      <span className="text-sm font-semibold">4.9</span>
                    </div>
                  </div>
                  <p className="text-stone-600 text-sm mb-4">{room.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-emerald-700">
                      {room.price.toLocaleString('fr-FR')} <span className="text-sm font-normal text-stone-500">Ar/nuit</span>
                    </span>
                    <Link to="/chambres" className="text-emerald-600 font-semibold text-sm hover:underline">Détails →</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/chambres"
              className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:gap-3 transition-all"
            >
              Voir toutes les chambres <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-emerald-700 to-teal-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt pour l'évasion ?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Réservez dès maintenant votre séjour au 3P Guest House et vivez une expérience malgache authentique.
          </p>
          <Link
            to="/reservation"
            className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            Demander une réservation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default AppLayout;
