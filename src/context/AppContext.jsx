import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainView, setMainView] = useState('public');
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) fetchProfile(session.user.id);
        else setProfile(null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function fetchProfile(userId) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    setProfile(data);
  }


  async function refreshProfile() {
    if (!session?.user?.id) return;
    await fetchProfile(session.user.id);
  }

  async function signIn(email, password) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async function signUp(email, password, name) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (error) throw error;
    // El trigger handle_new_user() crea el profile automáticamente.
    // Si el proyecto tiene "Confirm email" activo, session será null hasta confirmar.
    return data;
  }

  async function signOut() {
    await supabase.auth.signOut();
    setProfile(null);
    setMainView('public');
  }

  const openLogin = () => setLoginOpen(true);
  const closeLogin = () => setLoginOpen(false);
  const isAdmin = profile?.role === 'admin';

  return (
    <AppContext.Provider
      value={{
        session, profile, loading,
        mainView, setMainView,
        loginOpen, openLogin, closeLogin,
        isAdmin,
        signIn, signUp, signOut,
        refreshProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider');
  return ctx;
}