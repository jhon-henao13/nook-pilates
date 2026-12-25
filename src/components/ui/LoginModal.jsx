import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function LoginModal() {
  const { loginOpen, closeLogin, signIn, signUp } = useApp();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!loginOpen) return null;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') await signIn(email, password);
      else await signUp(email, password, name);
      closeLogin();
      setEmail(''); setPassword(''); setName('');
    } catch (err) {
      setError(err?.message || 'Error de autenticación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4">
      <div className="bg-cream rounded-[2rem] max-w-md w-full p-6 sm:p-7 shadow-2xl border border-beige-dark relative animate-pop">
        <button
          onClick={closeLogin}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-beige hover:bg-beige-dark flex items-center justify-center text-espresso text-sm"
          aria-label="Cerrar"
        >
          ✕
        </button>

        <div className="bg-terracotta rounded-2xl p-4 flex flex-col items-center justify-center text-center mb-5 mt-2">
          <span className="nook-eyebrow text-[10px] text-cream/90">Tu rincón seguro</span>
        </div>

        <h3 className="font-display text-2xl text-espresso text-center">
          {mode === 'login' ? 'Bienvenida/o de vuelta' : 'Crea tu cuenta Nook'}
        </h3>

        <form onSubmit={submit} className="space-y-3.5 mt-5">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-espresso mb-1">Nombre completo</label>
              <input
                type="text" value={name} onChange={(e) => setName(e.target.value)} required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-espresso mb-1">Correo</label>
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-espresso mb-1">Contraseña</label>
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
            />
          </div>

          {error && <p className="text-xs text-red-600">{error}</p>}

          <button
            type="submit" disabled={loading}
            className="w-full py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark disabled:opacity-60 text-cream font-semibold text-sm transition-all"
          >
            {loading ? 'Cargando…' : mode === 'login' ? 'Entrar a Mi Rincón' : 'Crear cuenta'}
          </button>
        </form>

        <p className="text-center text-xs text-espresso-muted mt-5">
          {mode === 'login' ? '¿Aún no tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
          <button
            onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
            className="font-semibold text-terracotta hover:underline"
          >
            {mode === 'login' ? 'Crear cuenta' : 'Iniciar sesión'}
          </button>
        </p>
      </div>
    </div>
  );
}