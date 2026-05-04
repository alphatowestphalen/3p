import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Wifi, Check } from 'lucide-react';
import Layout from '@/components/Layout';
import { rooms } from '@/data/content';

const Rooms: React.FC = () => {
  const [filter, setFilter] = useState<number | 'all'>('all');

  const filtered = filter === 'all' ? rooms : rooms.filter((r) => r.capacity >= filter);

  return (
    <Layout>
      <div className="pt-32 pb-20 px-4 bg-gradient-to-b from-emerald-50 to-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Hébergement</span>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">Nos Chambres</h1>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Choisissez parmi nos chambres soigneusement aménagées pour un séjour confortable et serein.
            </p>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { v: 'all' as const, l: 'Toutes' },
              { v: 2, l: '2+ personnes' },
              { v: 3, l: '3+ personnes' },
              { v: 4, l: '4+ personnes' },
            ].map((opt) => (
              <button
                key={String(opt.v)}
                onClick={() => setFilter(opt.v)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                  filter === opt.v
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {opt.l}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {filtered.map((room) => (
              <div key={room.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 group">
                <div className="relative h-72 overflow-hidden">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-4 py-2 rounded-full shadow-md">
                    <span className="text-emerald-700 font-bold">{room.price.toLocaleString('fr-FR')} Ar</span>
                    <span className="text-xs text-stone-500"> /nuit</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-2xl font-bold text-stone-900">{room.name}</h3>
                    <div className="flex items-center gap-1 text-stone-500 text-sm">
                      <Users size={16} />
                      <span>{room.capacity}</span>
                    </div>
                  </div>
                  <p className="text-stone-600 mb-4">{room.description}</p>
                  <ul className="space-y-2 mb-6">
                    {room.amenities.map((a) => (
                      <li key={a} className="flex items-center gap-2 text-sm text-stone-600">
                        <Check size={16} className="text-emerald-600" />
                        {a}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/reservation"
                    state={{ roomName: room.name }}
                    className="block text-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition"
                  >
                    Réserver cette chambre
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-stone-500 py-10">Aucune chambre ne correspond à ce filtre.</p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Rooms;
