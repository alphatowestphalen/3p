import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Layout from '@/components/Layout';

interface GalleryImage {
  src: string;
  caption: string;
  category: 'Chambres' | 'Piscine' | 'Jardin' | 'Restauration' | 'Activités' | 'Environs';
}

const galleryImages: GalleryImage[] = [
  // Existing assets
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890281609_a2b74d12.png', caption: 'Vue panoramique du 3P Guest House au coucher du soleil', category: 'Environs' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890430649_6cf84d2c.png', caption: 'Notre piscine au cœur du jardin tropical', category: 'Piscine' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890298780_6cce3a4d.jpg', caption: 'Chambre Baobab — confort et lumière naturelle', category: 'Chambres' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890299446_5b7db974.jpg', caption: 'Chambre Lémurien avec vue sur jardin', category: 'Chambres' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890361955_87587fca.png', caption: 'Suite Andringitra — notre suite premium', category: 'Chambres' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890304541_dde9078b.jpg', caption: 'Bungalow Tsienimparihy en pleine nature', category: 'Chambres' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890481496_e1011df0.png', caption: 'Étang de pêche au petit matin', category: 'Activités' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890583511_15b79ac8.png', caption: 'Terrain de pétanque ombragé', category: 'Activités' },

  // New gallery images
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891103570_ef987314.jpg', caption: 'Chambre traditionnelle avec moustiquaire', category: 'Chambres' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890993786_b38b7026.png', caption: 'Détails authentiques de nos hébergements', category: 'Chambres' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890974617_829ef67b.jpg', caption: 'Ambiance chaleureuse à la malgache', category: 'Chambres' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891122431_6af2be42.jpg', caption: 'Allée fleurie du jardin tropical', category: 'Jardin' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891121288_dbcb55c4.jpg', caption: 'Hibiscus et frangipaniers en fleur', category: 'Jardin' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891123778_ac584c43.jpg', caption: 'Coin de fraîcheur au jardin', category: 'Jardin' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891139278_00302d52.jpg', caption: 'Petit-déjeuner sur la terrasse', category: 'Restauration' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891260731_cf3e3060.jpg', caption: 'Table dressée face aux montagnes', category: 'Restauration' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891277711_95b36ffe.jpg', caption: 'Rizières en terrasses des hauts plateaux', category: 'Environs' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891384456_f203d939.png', caption: 'Coucher de soleil sur Ambalavao', category: 'Environs' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891398732_5928c291.jpg', caption: 'Massif granitique de l\'Andringitra', category: 'Environs' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891483335_c6b094f0.png', caption: 'Hamac et lanternes pour soirées détente', category: 'Jardin' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891416463_cf7aafa8.jpg', caption: 'Espace lounge extérieur au crépuscule', category: 'Jardin' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891500610_3cac7806.jpg', caption: 'Lémurien maki à la Réserve d\'Anja', category: 'Environs' },
  { src: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777891550255_87f2d370.png', caption: 'Faune locale à découvrir aux alentours', category: 'Environs' },
];

const categories = ['Tous', 'Chambres', 'Piscine', 'Jardin', 'Restauration', 'Activités', 'Environs'] as const;

const Gallery: React.FC = () => {
  const [activeCat, setActiveCat] = useState<(typeof categories)[number]>('Tous');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (activeCat === 'Tous' ? galleryImages : galleryImages.filter((i) => i.category === activeCat)),
    [activeCat]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  }, [filtered.length]);
  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  // Keyboard controls
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, next, prev, closeLightbox]);

  // Lock scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIndex]);

  // Reset filter index when changing filter
  useEffect(() => { setLightboxIndex(null); }, [activeCat]);

  return (
    <Layout>
      <div className="pt-32 pb-20 px-4 bg-gradient-to-b from-stone-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Galerie</span>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">Notre univers en images</h1>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Plongez dans l'atmosphère du 3P Guest House : chambres, jardins, piscine et paysages d'Ambalavao.
            </p>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                  activeCat === c
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Masonry grid using CSS columns */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [column-fill:_balance]">
            {filtered.map((img, idx) => (
              <button
                key={img.src}
                onClick={() => setLightboxIndex(idx)}
                className="group relative mb-4 block w-full overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all break-inside-avoid focus:outline-none focus:ring-4 focus:ring-emerald-500/40"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-left">
                  <div className="flex items-center gap-2 text-white">
                    <ZoomIn size={18} />
                    <span className="text-xs uppercase tracking-wide font-semibold opacity-80">
                      {img.category}
                    </span>
                  </div>
                  <p className="text-white text-sm mt-1 font-medium line-clamp-2">{img.caption}</p>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-stone-500 py-16">Aucune image dans cette catégorie.</p>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Galerie photo"
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            aria-label="Fermer"
            className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-10"
          >
            <X size={24} />
          </button>

          {/* Counter */}
          <div className="absolute top-6 left-6 text-white/80 text-sm font-medium z-10">
            {lightboxIndex + 1} / {filtered.length}
          </div>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Image précédente"
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-10"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Image + caption */}
          <div
            className="relative max-w-6xl w-full px-4 md:px-20 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].caption}
              className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center max-w-2xl">
              <span className="inline-block bg-emerald-600/90 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2 tracking-wide uppercase">
                {filtered[lightboxIndex].category}
              </span>
              <p className="text-white text-base md:text-lg">{filtered[lightboxIndex].caption}</p>
            </div>
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Image suivante"
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition z-10"
          >
            <ChevronRight size={28} />
          </button>

          {/* Hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-xs hidden md:block">
            Utilisez ← → pour naviguer · Échap pour fermer
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
