import { Sparkles } from 'lucide-react';

const VIEWS = [
  { id: 'public', label: 'Sitio Público' },
  { id: 'student', label: 'Mi Rincón (Alumna: Sofía)' },
  { id: 'admin', label: 'Panel Admin' },
];

export default function DemoSwitcher({
  view,
  activeView,
  onChange,
  onChangeView,
  isAdmin = true,
}) {

  const currentView = view ?? activeView ?? 'public';
  const handleChange = onChange ?? onChangeView;
  const visibleViews = VIEWS.filter((v) => v.id !== 'admin' || isAdmin);


  return (
    <div className="w-full bg-olive-deep text-cream border-b border-cream/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-[11px] sm:text-xs font-montserrat text-cream/90">
          <Sparkles className="w-3.5 h-3.5 text-olive-sage shrink-0" />
          <span className="hidden sm:inline font-medium">Simulador en Tiempo Real</span>
          <span className="text-cream/70">· Cambia entre Sitio Editorial, Mi Rincón y Panel Admin</span>
        </p>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Cambiar vista del simulador">

          {visibleViews.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleChange?.(item.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-montserrat font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
                  active
                    ? 'bg-terracotta text-cream shadow-sm'
                    : 'bg-cream/10 text-cream/85 hover:bg-cream/20'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          
        </div>
      </div>
    </div>
  );
}