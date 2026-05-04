import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import Layout from '@/components/Layout';

const Contact: React.FC = () => {
  return (
    <Layout>
      <div className="pt-32 pb-20 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Nous contacter</span>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">Contact</h1>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Une question ? Nous sommes à votre écoute pour préparer votre séjour.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-4">
              <ContactCard icon={<MapPin />} title="Adresse">
                Ambalavao Tsienimparihy 303<br />
                Fianarantsoa, Madagascar
              </ContactCard>
              <ContactCard icon={<Phone />} title="Téléphone">
                <a href="tel:+261340000000" className="hover:text-emerald-600 transition">+261 34 00 000 00</a>
              </ContactCard>
              <ContactCard icon={<Mail />} title="Email">
                <a href="mailto:contact@3p-guesthouse.mg" className="hover:text-emerald-600 transition">contact@3p-guesthouse.mg</a>
              </ContactCard>
              <ContactCard icon={<Clock />} title="Horaires d'accueil">
                Tous les jours, de 7h à 22h
              </ContactCard>
              <a
                href="https://wa.me/261340000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white p-5 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <MessageCircle size={24} />
                <div>
                  <div className="font-bold">WhatsApp</div>
                  <div className="text-sm text-emerald-100">Réponse rapide garantie</div>
                </div>
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl h-[500px]">
              <iframe
                src="https://www.google.com/maps?q=Ambalavao,+Madagascar&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte 3P Guest House"
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

const ContactCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-white p-5 rounded-2xl shadow-md flex items-start gap-4">
    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-stone-900 mb-1">{title}</h3>
      <p className="text-stone-600 text-sm">{children}</p>
    </div>
  </div>
);

export default Contact;
