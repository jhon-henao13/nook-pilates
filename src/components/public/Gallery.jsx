import { useState } from 'react';
import { Pin, Play, ArrowRight, X, Heart, ExternalLink } from 'lucide-react';
import heroFallback from '../../assets/hero.png';
import heroAvif from '../../assets/background-hero.avif';

const DEFAULT_ITEMS = [
  {
    id: 'g1',
    src: heroAvif || heroFallback,
    alt: 'Práctica grupal en colchoneta con luz natural',
    kind: 'pin',
    caption: 'Luz de mañana en nuestro salón de 10 camas reformer.',
    tags: ['#NookPilates', '#Zapopan'],
    likes: 148,
    permalink: null,
  },
  {
    id: 'g2',
    src: heroFallback,
    alt: 'Sesión de fuerza en estudio amplio',
    kind: 'pin',
    caption: 'Grupos reducidos para cuidar cada alineación.',
    tags: ['#ReformerBoutique', '#ElCapullo'],
    likes: 112,
    permalink: null,
  },
  {
    id: 'g3',
    src: heroAvif || heroFallback,
    alt: 'Postura consciente sobre tapete de madera',
    kind: 'video',
    caption: 'Transiciones lentas para liberar tensión cervical.',
    tags: ['#ControlPostural', '#NookPilates'],
    likes: 194,
    permalink: null,
  },
  {
    id: 'g4',
    src: heroFallback,
    alt: 'Arquitectura del estudio con árboles y ventanales',
    kind: 'none',
    caption: 'Aurelio Ortega 650 · Entrada por Santa Elena.',
    tags: ['#ArquitecturaNook', '#Zapopan'],
    likes: 89,
    permalink: null,
  },
  {
    id: 'g5',
    src: heroAvif || heroFallback,
    alt: 'Matcha latte en taza de cerámica tras la clase',
    kind: 'video',
    caption: 'El ritual después de mover el cuerpo.',
    tags: ['#RitualNook', '#SlowMorning'],
    likes: 231,
    permalink: null,
  },
  {
    id: 'g6',
    src: heroFallback,
    alt: 'Movimiento al aire libre frente al mar',
    kind: 'none',
    caption: 'Comunidad Nook dentro y fuera del estudio.',
    tags: ['#ComunidadNook', '#PilatesLife'],
    likes: 164,
    permalink: null,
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
      className="max-w-full mx-auto px-4 sm:px-8 lg:px-24 py-14 sm:py-24 border-t border-beige-dark/70 bg-beige/35"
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

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group relative aspect-[1/1] w-full overflow-hidden rounded-none bg-beige-niche border border-beige-dark/80 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
            />

            {/* Velo editorial tipo post IG */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/30 to-espresso/10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
            />

            {item.kind === 'pin' && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-espresso/65 text-cream backdrop-blur-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              >
                <Pin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </span>
            )}

            {item.kind === 'video' && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-espresso/65 text-cream backdrop-blur-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              >
                <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current ml-0.5" />
              </span>
            )}

            {/* Metadata inferior revelada en hover/focus */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-3 sm:p-6 flex flex-col justify-end translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300 ease-out">
              <p className="font-montserrat text-[11px] sm:text-sm text-cream leading-snug line-clamp-2 drop-shadow-sm">
                {item.caption}
              </p>

              {item.tags?.length > 0 && (
                <p className="mt-1 font-montserrat text-[10px] sm:text-[13px] font-medium text-cream/90 truncate">
                  {item.tags.join(' ')}
                </p>
              )}

              <div className="mt-2 sm:mt-3 flex items-center justify-between gap-1.5 text-[10px] sm:text-xs font-montserrat text-cream/90">
                <span className="inline-flex items-center gap-1 min-w-0">
                  <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-beige fill-beige/80 shrink-0" />
                  <span className="font-medium shrink-0">{item.likes ?? 0}</span>
                  <span className="opacity-75 shrink-0">·</span>
                  <span className="truncate">{handle}</span>
                </span>

                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-wider text-cream/85 shrink-0">
                  <span>Ver</span>
                  <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </span>
              </div>
            </div>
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

            <div className="p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-montserrat text-sm text-espresso">{selectedItem.caption}</p>
                {selectedItem.tags?.length > 0 && (
                  <p className="font-montserrat text-xs text-terracotta mt-1">
                    {selectedItem.tags.join(' ')}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="inline-flex items-center gap-1 font-montserrat text-xs text-espresso-muted">
                  <Heart className="w-3.5 h-3.5 text-terracotta" />
                  {selectedItem.likes ?? 0}
                </span>
                <span className="font-montserrat text-xs text-espresso-muted">{handle}</span>
                {selectedItem.permalink && (
                  <a
                    href={selectedItem.permalink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-espresso text-cream text-xs font-montserrat hover:bg-terracotta transition-colors"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}