import { useState } from 'react';
import { Pin, Play, ArrowRight, X } from 'lucide-react';
import heroFallback from '../../assets/hero.png';
import heroAvif from '../../assets/background-hero.avif';

const DEFAULT_ITEMS = [
  {
    id: 'g1',
    src: heroAvif || heroFallback,
    alt: 'Práctica grupal en colchoneta con luz natural',
    kind: 'pin',
    caption: 'Mañanas de control y respiración en El Capullo.',
  },
  {
    id: 'g2',
    src: heroFallback,
    alt: 'Sesión de fuerza en estudio amplio',
    kind: 'pin',
    caption: 'Grupos reducidos para cuidar cada alineación.',
  },
  {
    id: 'g3',
    src: heroAvif || heroFallback,
    alt: 'Postura consciente sobre tapete de madera',
    kind: 'video',
    caption: 'Transiciones lentas para liberar tensión cervical.',
  },
  {
    id: 'g4',
    src: heroFallback,
    alt: 'Arquitectura del estudio con árboles y ventanales',
    kind: 'none',
    caption: 'Aurelio Ortega 650 · Entrada por Santa Elena.',
  },
  {
    id: 'g5',
    src: heroAvif || heroFallback,
    alt: 'Matcha latte en taza de cerámica tras la clase',
    kind: 'video',
    caption: 'El ritual después de mover el cuerpo.',
  },
  {
    id: 'g6',
    src: heroFallback,
    alt: 'Movimiento al aire libre frente al mar',
    kind: 'none',
    caption: 'Comunidad Nook dentro y fuera del estudio.',
  },
];

export default function Gallery({
  handle = '@nookpilates.gdl',
  items = DEFAULT_ITEMS,
  onOpenCommunityWall,
}) {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section
      id="sec-galeria"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-beige-dark/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="font-montserrat text-[11px] sm:text-xs uppercase tracking-[0.18em] text-espresso-muted font-medium">
          FOLLOW US <span className="italic font-semibold text-espresso">{handle}</span>
        </p>

        <button
          type="button"
          onClick={onOpenCommunityWall}
          className="inline-flex items-center gap-1.5 text-xs font-montserrat font-medium text-espresso hover:text-terracotta transition-colors"
        >
          <span>Ver Muro de la comunidad</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-beige-niche border border-beige-dark/80 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />

            {item.kind === 'pin' && (
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-espresso/65 text-cream backdrop-blur-sm flex items-center justify-center"
              >
                <Pin className="w-3.5 h-3.5" />
              </span>
            )}

            {item.kind === 'video' && (
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-espresso/65 text-cream backdrop-blur-sm flex items-center justify-center"
              >
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
            )}
          </button>
        ))}
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.alt}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-espresso/80 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-[2rem] bg-cream border border-beige-dark overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-[16/10] bg-espresso">
              <img
                src={selectedItem.src}
                alt={selectedItem.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Cerrar vista previa"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-espresso/80 text-cream flex items-center justify-center hover:bg-espresso"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <p className="font-montserrat text-sm text-espresso">{selectedItem.caption}</p>
              <span className="font-montserrat text-xs text-espresso-muted shrink-0">{handle}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}