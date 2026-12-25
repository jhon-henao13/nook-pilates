import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ members: 0, posts: 0, packages: 0, bookings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [members, posts, packages, bookings] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('wall_posts').select('*', { count: 'exact', head: true }),
        supabase.from('packages').select('*', { count: 'exact', head: true }),
        supabase.from('bookings').select('*', { count: 'exact', head: true }),
      ]);
      setStats({
        members: members.count ?? 0,
        posts: posts.count ?? 0,
        packages: packages.count ?? 0,
        bookings: bookings.count ?? 0,
      });
      setLoading(false);
    })();
  }, []);

  const cards = [
    { label: 'Miembros',  value: stats.members,  tone: 'bg-olive-light text-olive-deep' },
    { label: 'Reservas',  value: stats.bookings, tone: 'bg-terracotta-light text-terracotta' },
    { label: 'Paquetes',  value: stats.packages, tone: 'bg-beige text-espresso' },
    { label: 'Posts muro', value: stats.posts,   tone: 'bg-olive-light text-olive-deep' },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl text-espresso mb-4">Reportes</h2>
      {loading ? (
        <div className="h-32 rounded-2xl bg-beige/50 animate-pulse" />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cards.map((c) => (
            <div key={c.label} className={`rounded-2xl p-5 ${c.tone}`}>
              <span className="nook-eyebrow text-[10px] font-semibold block opacity-80">
                {c.label}
              </span>
              <span className="font-display text-3xl mt-1 block">{c.value}</span>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-espresso-muted mt-6">
        Próximamente: ingresos por tarjeta/PayPal, ocupación por clase y cohortes.
      </p>
    </div>
  );
}