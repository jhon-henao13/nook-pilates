import { AppProvider, useApp } from './context/AppContext';
import DemoSwitcher from './components/layout/DemoSwitcher';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PublicSite from './components/public/PublicSite';
import StudentCorner from './components/student/StudentCorner';
import AdminPanel from './components/AdminPanel';
import LoginModal from './components/ui/LoginModal'; // <-- Ya está aquí

function AppShell() {
  const { mainView, setMainView, loading, profile, isAdmin } = useApp();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="w-8 h-8 rounded-full border-2 border-terracotta border-t-transparent animate-spin" />
      </div>
    );
  }

  const safeView =
    (mainView === 'student' || mainView === 'admin') && !profile
      ? 'public'
      : mainView === 'admin' && !isAdmin
        ? 'student'
        : mainView;

  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso antialiased">
      <DemoSwitcher view={safeView} onChange={setMainView} isAdmin={isAdmin} />
      <Header view={safeView} />
      <main className="flex-1">
        {safeView === 'public' && <PublicSite />}
        {safeView === 'student' && <StudentCorner />}
        {safeView === 'admin' && isAdmin && <AdminPanel />}
      </main>
      <Footer />
      <LoginModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}