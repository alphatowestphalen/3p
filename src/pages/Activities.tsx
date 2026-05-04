import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { activities } from '@/data/content';

const Activities: React.FC = () => {
  return (
    <Layout>
      <div className="pt-32 pb-20 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Loisirs sur place</span>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">Nos Activités</h1>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Trois lettres, trois plaisirs : Piscine, Pêche, Pétanque — tout pour un séjour réussi.
            </p>
          </div>

          <div className="space-y-16">
            {activities.map((act, idx) => (
              <div
                key={act.id}
                className={`grid md:grid-cols-2 gap-10 items-center ${
                  idx % 2 === 1 ? 'md:[direction:rtl]' : ''
                }`}
              >
                <div className="md:[direction:ltr] relative group">
                  <div className="absolute -inset-3 bg-gradient-to-br from-emerald-300 to-teal-400 rounded-3xl rotate-2 opacity-30 group-hover:rotate-1 transition" />
                  <img
                    src={act.image}
                    alt={act.name}
                    className="relative w-full h-80 object-cover rounded-3xl shadow-xl"
                  />
                </div>
                <div className="md:[direction:ltr]">
                  <span className="text-emerald-600 text-xs font-semibold tracking-widest uppercase">
                    Activité {idx + 1}/3
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-2 mb-4">{act.name}</h2>
                  <p className="text-stone-600 leading-relaxed mb-6">{act.description}</p>
                  <ul className="space-y-3 mb-6">
                    {act.details.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-stone-700">
                        <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={14} />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-gradient-to-r from-emerald-700 to-teal-700 rounded-3xl p-10 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Envie de profiter de tout ça ?</h2>
            <p className="text-white/90 mb-6">Toutes nos activités sont incluses ou disponibles sur place pour les résidents.</p>
            <Link
              to="/reservation"
              className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-3 rounded-full font-bold hover:bg-stone-100 transition"
            >
              Réserver mon séjour <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Activities;
