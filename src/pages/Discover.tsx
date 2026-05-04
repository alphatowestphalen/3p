import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { attractions } from '@/data/content';

const Discover: React.FC = () => {
  const [active, setActive] = useState<string>('Tous');
  const categories = ['Tous', ...Array.from(new Set(attractions.map((a) => a.category)))];
  const filtered = active === 'Tous' ? attractions : attractions.filter((a) => a.category === active);

  return (
    <Layout>
      <div className="pt-32 pb-20 px-4 bg-gradient-to-b from-amber-50 to-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Tourisme</span>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">Découvrir Ambalavao</h1>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Explorez les trésors naturels, culturels et artisanaux qui font la richesse de notre région.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                  active === c
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-1 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={a.image} alt={a.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                    {a.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-stone-900 mb-2">{a.name}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Discover;
