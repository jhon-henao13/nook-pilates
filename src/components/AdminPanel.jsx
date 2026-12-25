import { useState } from 'react';
import { useApp } from '../context/AppContext';
import AdminSchedule from './admin/AdminSchedule';
import AdminDashboard from './admin/AdminDashboard';
import AdminCRM from './admin/AdminCRM';
import AdminCoaches from './admin/AdminCoaches';
import AdminBroadcasts from './admin/AdminBroadcasts';
import AdminPackages from './admin/AdminPackages';

const TABS = [
  { id: 'schedule',   label: '1. Horarios',   Component: AdminSchedule },
  { id: 'dashboard',  label: '2. Reportes',   Component: AdminDashboard },
  { id: 'crm',        label: '3. CRM',        Component: AdminCRM },
  { id: 'coaches',    label: '4. Coaches',    Component: AdminCoaches },
  { id: 'broadcasts', label: '5. Muro',       Component: AdminBroadcasts },
  { id: 'packages',   label: '6. Paquetes',   Component: AdminPackages },
];

export default function AdminPanel() {
  const { profile, isAdmin } = useApp();
  const [tab, setTab] = useState('schedule');

  if (!profile || !isAdmin) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <span className="nook-eyebrow text-[11px] text-olive-deep">Panel Admin</span>
        <h2 className="font-display text-3xl text-espresso mt-2">Acceso restringido</h2>
        <p className="text-espresso-muted mt-3">
          Necesitas una cuenta con{' '}
          <code className="bg-beige px-1.5 py-0.5 rounded">role = "admin"</code> en{' '}
          <code className="bg-beige px-1.5 py-0.5 rounded">profiles</code>.
        </p>
      </div>
    );
  }

  const Active = TABS.find((t) => t.id === tab)?.Component;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <span className="nook-eyebrow text-[11px] text-olive-deep">Panel Admin</span>
        <h1 className="font-display text-3xl sm:text-4xl text-espresso mt-2">
          Administración Nook
        </h1>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 border-b border-beige">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              tab === t.id
                ? 'bg-terracotta text-cream'
                : 'bg-beige/60 text-espresso hover:bg-beige-dark'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {Active ? <Active /> : <p className="text-sm text-espresso-muted">Componente no encontrado.</p>}
    </div>
  );
}