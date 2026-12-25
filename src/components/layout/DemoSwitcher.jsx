import { useApp } from '../../context/AppContext';

export default function DemoSwitcher({ view, onChange, isAdmin }) {
  const { profile } = useApp();

  const item = (v, label) => {
    const active = view === v;
    return (
      <button
        onClick={() => onChange(v)}
        className={`px-3 py-1 rounded-full font-montserrat font-semibold transition-all text-[11px] sm:text-xs ${
          active
            ? 'bg-terracotta text-cream shadow-sm'
            : 'bg-white/10 hover:bg-white/20 text-cream'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="bg-olive-deep text-cream text-[11px] py-2 px-3 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="hidden md:flex items-center gap-2 text-cream/85 font-montserrat tracking-wide">
          <span className="w-2 h-2 rounded-full bg-olive-sage animate-pulse" />
          <span>Simulador · Cambia entre Sitio, Mi Rincón y Admin</span>
        </div>
        <div className="flex items-center gap-1.5 mx-auto md:mx-0 flex-wrap justify-center">
          {item('public', 'Sitio Público')}
          {item('student', profile ? `Mi Rincón (${profile.name?.split(' ')[0] || 'Alumna'})` : 'Mi Rincón')}
          {isAdmin && item('admin', 'Panel Admin')}
        </div>
      </div>
    </div>
  );
}