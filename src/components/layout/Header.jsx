import { useEffect, useRef, useState } from 'react';
import { Menu, X, UserCheck, ChevronDown } from 'lucide-react';
import BrandLogo from '../brand/BrandLogo';
import { useApp } from '../../context/AppContext';

const NAV_LINKS = [
  { href: '#sec-hero', label: 'Home' },
  { href: '#sec-paquetes', label: 'Paquetes' },
  { href: '#sec-horarios', label: 'Horarios' },
  { href: '#sec-coaches', label: 'Coaches' },
  { href: '#sec-galeria', label: 'Galería' },
  { href: '#sec-contacto', label: 'Contacto' },
];

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Header({
  user,
  onOpenLogin,
  onLogout,
  onNavigateCorner,
  instagramUrl = 'https://instagram.com',
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);

  const app = useApp();
  const isAdmin = Boolean(app?.isAdmin);
  const currentView = app?.mainView;

  const currentUser = user ?? app?.profile;
  const handleOpenLogin = onOpenLogin ?? app?.openLogin;
  const handleLogout =
    onLogout ??
    (async () => {
      await (app?.logout ?? app?.signOut)?.();
      app?.setMainView?.('public');
    });
  const handleNavigateCorner = onNavigateCorner ?? (() => app?.setMainView?.('student'));

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(event) {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!currentUser) {
      setMenuOpen(false);
    }
  }, [currentUser]);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-beige-dark/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#sec-hero"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
        >
          <BrandLogo variant="dark" className="h-16 w-auto" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-montserrat uppercase tracking-[0.14em] text-espresso/80 hover:text-terracotta transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram de Nook Pilates"
            className="w-9 h-9 rounded-full border border-beige-dark bg-beige-niche/70 flex items-center justify-center text-espresso hover:bg-terracotta hover:text-cream hover:border-terracotta transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          {currentUser ? (
            <div ref={menuContainerRef} className="relative">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-beige-niche border border-beige-dark text-left hover:border-terracotta/50 transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-terracotta/15 text-terracotta flex items-center justify-center">
                    <UserCheck className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-xs font-semibold text-espresso">{currentUser.name}</span>
                    <span className="block text-[10px] text-espresso-muted">
                      {currentView === 'admin' ? 'Modo Estudio' : `${currentUser.credits ?? 0} créd.`}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-espresso-muted transition-transform ${
                      menuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-full bg-espresso text-cream text-xs font-montserrat font-medium hover:bg-terracotta transition-colors"
                >
                  Cerrar sesión
                </button>
              </div>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-52 rounded-2xl bg-cream border border-beige-dark shadow-lg p-1.5 z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      app?.setMainView?.('public');
                    }}
                    className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-montserrat text-espresso hover:bg-beige-niche"
                  >
                    Sitio público
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      handleNavigateCorner?.();
                    }}
                    className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-montserrat text-espresso hover:bg-beige-niche"
                  >
                    Mi Rincón
                  </button>

                  {isAdmin && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        app?.setMainView?.('admin');
                      }}
                      className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-montserrat font-semibold text-terracotta hover:bg-terracotta-light/60"
                    >
                      Panel Admin
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleOpenLogin}
              className="px-5 py-2.5 rounded-full bg-espresso text-cream text-xs font-montserrat font-medium tracking-wide hover:bg-terracotta transition-colors"
            >
              Iniciar sesión
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="md:hidden w-10 h-10 rounded-full border border-beige-dark flex items-center justify-center text-espresso"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-cream border-t border-beige-dark px-4 py-5 space-y-4">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-montserrat text-espresso hover:text-terracotta py-1"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-beige-dark flex flex-col gap-2.5">
            {currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleNavigateCorner?.();
                  }}
                  className="w-full py-2.5 px-4 rounded-full bg-beige-niche border border-beige-dark text-espresso text-xs font-medium flex items-center justify-between"
                >
                  <span>{currentUser.name}</span>
                  <span className="text-espresso-muted">
                    {currentView === 'admin' ? 'Modo Estudio' : `${currentUser.credits ?? 0} créd.`}
                  </span>
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      app?.setMainView?.('admin');
                    }}
                    className="w-full py-2.5 px-4 rounded-full bg-terracotta-light/60 text-terracotta text-xs font-semibold"
                  >
                    Panel Admin
                  </button>
                )}
                <button
                  type="button"
                  onClick={async () => {
                    setMobileOpen(false);
                    await handleLogout?.();
                  }}
                  className="w-full py-2.5 rounded-full bg-espresso text-cream text-xs font-medium hover:bg-terracotta transition-colors"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleOpenLogin?.();
                }}
                className="w-full py-2.5 rounded-full bg-espresso text-cream text-xs font-medium hover:bg-terracotta transition-colors"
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