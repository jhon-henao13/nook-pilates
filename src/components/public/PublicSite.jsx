import { useApp } from '../../context/AppContext';
import Hero from './Hero';
import PackagesBar from './PackagesBar';
import Ritual from './Ritual';
import PublicSchedule from './PublicSchedule';
import Coaches from './Coaches';
import Gallery from './Gallery';
import Contact from './Contact';

export default function PublicSite() {
  const { profile, setMainView, openLogin } = useApp();

  const handleReserveClick = () => {
    if (profile) {
      setMainView('student');
      return;
    }

    const scheduleEl = document.getElementById('sec-horarios');
    if (scheduleEl) {
      scheduleEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    openLogin?.();
  };

  const handlePackagesClick = (e) => {
    const packagesEl = document.getElementById('sec-paquetes');
    if (!packagesEl) return;
    e.preventDefault();
    packagesEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Hero
        onReserveClick={handleReserveClick}
        onPackagesClick={handlePackagesClick}
        address="Aurelio Ortega 650, El Capullo · Entrada por Santa Elena"
      />

      <PackagesBar />

      <Ritual />
      <PublicSchedule />

      <Coaches />
      <Gallery onOpenCommunityWall={() => setMainView('student')} />

      <Contact/>.

    </>
  );
}