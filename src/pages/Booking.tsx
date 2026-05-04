import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, User, Mail, Phone, Users, Check, AlertCircle } from 'lucide-react';
import Layout from '@/components/Layout';

interface FormData {
  name: string;
  email: string;
  phone: string;
  arrival: string;
  departure: string;
  guests: number;
  room: string;
  message: string;
}

const Booking: React.FC = () => {
  const location = useLocation() as { state?: { roomName?: string } };
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    arrival: '',
    departure: '',
    guests: 2,
    room: location.state?.roomName || '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) e.name = 'Nom requis';
    if (!form.email.trim()) e.email = 'Email requis';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide';
    if (!form.phone.trim()) e.phone = 'Téléphone requis';
    if (!form.arrival) e.arrival = 'Date d\'arrivée requise';
    if (!form.departure) e.departure = 'Date de départ requise';
    if (form.arrival && form.departure && new Date(form.arrival) >= new Date(form.departure)) {
      e.departure = 'La date de départ doit être après l\'arrivée';
    }
    if (form.guests < 1) e.guests = 'Au moins 1 personne';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('3p-bookings') || '[]');
    existing.push({ ...form, createdAt: new Date().toISOString() });
    localStorage.setItem('3p-bookings', JSON.stringify(existing));

    // Subscribe to CRM
    try {
      await fetch('https://famous.ai/api/crm/69f873408fd45a6c5a6186ff/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          name: form.name,
          source: 'booking-form',
          tags: ['booking-request', '3p-guesthouse'],
        }),
      });
    } catch {}

    setLoading(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm({ ...form, [key]: value });
    if (errors[key]) setErrors({ ...errors, [key]: undefined });
  };

  const mailtoLink = `mailto:contact@3p-guesthouse.mg?subject=${encodeURIComponent(
    'Demande de réservation - 3P Guest House'
  )}&body=${encodeURIComponent(
    `Bonjour,\n\nJe souhaite réserver au 3P Guest House.\n\nNom: ${form.name}\nEmail: ${form.email}\nTéléphone: ${form.phone}\nArrivée: ${form.arrival}\nDépart: ${form.departure}\nNombre de personnes: ${form.guests}\nChambre: ${form.room}\n\nMessage: ${form.message}\n\nMerci.`
  )}`;

  return (
    <Layout>
      <div className="pt-32 pb-20 px-4 bg-gradient-to-b from-emerald-50 to-stone-50 min-h-screen">
        <div className="max-w-3xl mx-auto">
          {submitted ? (
            <div className="bg-white rounded-3xl shadow-xl p-10 text-center animate-fade-in">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} className="text-emerald-600" />
              </div>
              <h1 className="text-3xl font-bold text-stone-900 mb-3">Demande envoyée !</h1>
              <p className="text-stone-600 mb-6 max-w-md mx-auto">
                Merci <strong>{form.name}</strong>, votre demande de réservation a bien été enregistrée.
                Nous vous répondrons sous 24h à l'adresse <strong>{form.email}</strong>.
              </p>
              <div className="bg-stone-50 rounded-xl p-5 text-left mb-6">
                <h3 className="font-semibold text-stone-900 mb-3">Récapitulatif</h3>
                <dl className="text-sm space-y-1 text-stone-600">
                  <div className="flex justify-between"><dt>Arrivée :</dt><dd className="font-medium text-stone-900">{form.arrival}</dd></div>
                  <div className="flex justify-between"><dt>Départ :</dt><dd className="font-medium text-stone-900">{form.departure}</dd></div>
                  <div className="flex justify-between"><dt>Personnes :</dt><dd className="font-medium text-stone-900">{form.guests}</dd></div>
                  {form.room && <div className="flex justify-between"><dt>Chambre :</dt><dd className="font-medium text-stone-900">{form.room}</dd></div>}
                </dl>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={mailtoLink}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-semibold transition"
                >
                  Envoyer aussi par email
                </a>
                <button
                  onClick={() => { setSubmitted(false); setForm({ ...form, name: '', email: '', phone: '', arrival: '', departure: '', message: '' }); }}
                  className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-6 py-3 rounded-full font-semibold transition"
                >
                  Nouvelle demande
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Réservation</span>
                <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">Demande de réservation</h1>
                <p className="text-stone-600">Remplissez le formulaire et nous vous répondrons sous 24h.</p>
              </div>

              <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-6 md:p-10 space-y-5">
                <Field label="Nom complet" icon={<User size={18} />} error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    className="input"
                    placeholder="Jean Dupont"
                  />
                </Field>

                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Email" icon={<Mail size={18} />} error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className="input"
                      placeholder="vous@email.com"
                    />
                  </Field>
                  <Field label="Téléphone" icon={<Phone size={18} />} error={errors.phone}>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className="input"
                      placeholder="+261 34 00 000 00"
                    />
                  </Field>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Date d'arrivée" icon={<Calendar size={18} />} error={errors.arrival}>
                    <input
                      type="date"
                      value={form.arrival}
                      onChange={(e) => update('arrival', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="input"
                    />
                  </Field>
                  <Field label="Date de départ" icon={<Calendar size={18} />} error={errors.departure}>
                    <input
                      type="date"
                      value={form.departure}
                      onChange={(e) => update('departure', e.target.value)}
                      min={form.arrival || new Date().toISOString().split('T')[0]}
                      className="input"
                    />
                  </Field>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Nombre de personnes" icon={<Users size={18} />} error={errors.guests}>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={form.guests}
                      onChange={(e) => update('guests', parseInt(e.target.value) || 1)}
                      className="input"
                    />
                  </Field>
                  <Field label="Chambre souhaitée (optionnel)">
                    <select
                      value={form.room}
                      onChange={(e) => update('room', e.target.value)}
                      className="input"
                    >
                      <option value="">Sans préférence</option>
                      <option value="Chambre Baobab">Chambre Baobab</option>
                      <option value="Chambre Lémurien">Chambre Lémurien</option>
                      <option value="Suite Andringitra">Suite Andringitra</option>
                      <option value="Bungalow Tsienimparihy">Bungalow Tsienimparihy</option>
                    </select>
                  </Field>
                </div>

                <Field label="Message (optionnel)">
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    className="input resize-none"
                    placeholder="Informations supplémentaires, demandes particulières..."
                  />
                </Field>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold py-4 rounded-xl transition shadow-lg hover:shadow-xl"
                >
                  {loading ? 'Envoi...' : 'Envoyer ma demande'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
      <style>{`
        .input {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid #e7e5e4;
          border-radius: 0.75rem;
          background: #fafaf9;
          font-size: 0.95rem;
          transition: all 0.2s;
        }
        .input:focus {
          outline: none;
          border-color: #059669;
          background: white;
          box-shadow: 0 0 0 3px rgba(5,150,105,0.1);
        }
      `}</style>
    </Layout>
  );
};

const Field: React.FC<{
  label: string;
  icon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}> = ({ label, icon, error, children }) => (
  <div>
    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 mb-2">
      {icon}
      {label}
    </label>
    {children}
    {error && (
      <p className="flex items-center gap-1 text-xs text-red-600 mt-1.5">
        <AlertCircle size={12} />
        {error}
      </p>
    )}
  </div>
);

export default Booking;
