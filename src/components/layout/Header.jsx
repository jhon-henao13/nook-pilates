import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import BrandLogo from '../brand/BrandLogo';
import MonitoAvatar from "../brand/MonitoAvatar";

const PUBLIC_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'sec-paquetes', label: 'Paquetes' },
  { id: 'sec-horarios', label: 'Horarios' },
  { id: 'sec-coaches', label: 'Coaches' },
  { id: 'sec-galeria', label: 'Galería' },
  { id: 'sec-contacto', label: 'Contacto' },
];

const ADMIN_TABS = [
  { id: 'schedule', label: 'Horarios' },
  { id: 'dashboard', label: 'Reportes' },
  { id: 'crm', label: 'CRM' },
  { id: 'coaches', label: 'Coaches' },
  { id: 'broadcasts', label: 'Muro' },
  { id: 'packages', label: 'Paquetes' },
];

export default function Header({ view }) {
  const { profile, setMainView, signOut, isAdmin, openLogin } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const goPublic = (id = 'top') => {
    setMobileOpen(false);
    if (view !== 'public') setMainView('public');
    if (id === 'top') return window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 40);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          <button onClick={() => goPublic('top')} className="py-2 pr-2 text-left shrink-0" aria-label="Nook Pilates Inicio">
            <div className="min-w-[124px] w-[126px] sm:w-[138px]">
              <BrandLogo variant="black-on-cream" />
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6 font-montserrat text-[11px] uppercase tracking-[0.17em]">
            {view === 'public' &&
              PUBLIC_LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => goPublic(l.id)}
                  className="text-espresso-muted hover:text-terracotta font-medium transition-colors"
                >
                  {l.label}
                </button>
              ))}
            {view === 'student' && (
              <>
                <button onClick={() => goPublic('top')} className="text-espresso-muted hover:text-espresso">← Inicio</button>
                <span className="border-b-2 border-terracotta text-espresso font-semibold py-1">Mi Rincón</span>
              </>
            )}
            {view === 'admin' &&
              ADMIN_TABS.map((t) => (
                <span key={t.id} className="text-espresso-muted hover:text-espresso cursor-pointer">
                  {t.label}
                </span>
              ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            {profile ? (
              <>
                <button
                  onClick={() => setMainView('student')}
                  className="hidden lg:flex items-center gap-2 bg-beige/85 hover:bg-beige-dark px-2.5 py-1.5 rounded-full transition-colors border border-beige-dark/60"
                >
                  <MonitoAvatar avatar={profile.avatar || {}} size="w-7 h-7" />
                  <div className="text-left leading-tight">
                    <span className="text-xs font-semibold text-espresso block">{profile.name?.split(' ')[0]}</span>
                    <span className="text-[10px] font-montserrat font-bold text-olive-deep block">
                      {profile.credits ?? 0} créd.
                    </span>
                  </div>
                </button>
                <button
                  onClick={signOut}
                  className="hidden lg:inline-flex px-3.5 py-2 rounded-full bg-beige hover:bg-beige-dark text-espresso text-xs font-semibold transition-colors"
                >
                  Salir
                </button>
              </>
            ) : (
              <button
                onClick={openLogin}
                className="hidden lg:inline-flex px-4 py-2 rounded-full bg-espresso hover:bg-terracotta text-cream text-xs font-semibold transition-all shadow-sm"
              >
                Entrar
              </button>
            )}

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Abrir menú"
              className="lg:hidden w-10 h-10 rounded-xl hover:bg-beige flex items-center justify-center text-espresso"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {mobileOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t border-beige shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-5 space-y-3">
            {profile && (
              <div className="flex items-center justify-between bg-beige/70 p-3 rounded-2xl border border-beige-dark">
                <div className="flex items-center gap-2.5">
                  <MonitoAvatar avatar={profile.avatar || {}} size="w-10 h-10" />
                  <div>
                    <span className="text-sm font-semibold text-espresso block">{profile.name}</span>
                    <span className="text-xs font-montserrat font-bold text-olive-deep">
                      {profile.credits ?? 0} créditos
                    </span>
                  </div>
                </div>
                <button onClick={signOut} className="px-3.5 py-2 rounded-full bg-espresso text-cream text-xs font-semibold">
                  Salir
                </button>
              </div>
            )}
            <nav className="grid grid-cols-2 gap-1.5">
              {PUBLIC_LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => goPublic(l.id)}
                  className="text-left px-3.5 py-2.5 rounded-xl hover:bg-beige text-sm font-medium text-espresso"
                >
                  {l.label}
                </button>
              ))}
            </nav>
            {!profile && (
              <button
                onClick={() => { setMobileOpen(false); openLogin(); }}
                className="w-full py-3 rounded-full bg-terracotta text-cream text-xs font-semibold shadow-sm"
              >
                Iniciar sesión
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}