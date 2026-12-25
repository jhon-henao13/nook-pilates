import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useApp } from '../../context/AppContext';

const PRESET_BADGES = ['Evento', 'Aviso', 'Nuevo', 'Ritual', 'Taller'];

export default function AdminBroadcasts() {
  const { profile } = useApp();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [badge, setBadge] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from('wall_posts')
      .select('*')
      .eq('author_type', 'nook')
      .order('created_at', { ascending: false })
      .limit(40);
    setPosts(data || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handlePost(e) {
    e.preventDefault();
    if (!profile || !text.trim()) return;
    setPosting(true);
    setError('');
    const { error: err } = await supabase.from('wall_posts').insert({
      author_type: 'nook',
      author_id: profile.id,
      modality: 'Aviso Nook',
      text: text.trim(),
      badge: badge.trim() || null,
      auto_generated: false,
    });
    setPosting(false);
    if (err) {
      setError(err.message);
      return;
    }
    setText('');
    setBadge('');
    load();
  }

  async function handleDelete(id) {
    if (!confirm('¿Eliminar este aviso del muro?')) return;
    const { error: err } = await supabase.from('wall_posts').delete().eq('id', id);
    if (err) {
      alert('Error: ' + err.message);
      return;
    }
    load();
  }

  return (
    <div>
      <h2 className="font-display text-2xl text-espresso mb-1">Muro · Difusión</h2>
      <p className="text-sm text-espresso-muted mb-5">
        Publica avisos oficiales como Nook. Los miembros los ven en su muro.
        Los hitos automáticos (25/50/100/200 y bienvenidas) aparecen aquí con badge “auto”.
      </p>

      {/* Composer */}
      <form
        onSubmit={handlePost}
        className="rounded-2xl border border-beige-dark bg-white p-5 mb-6 space-y-3"
      >
        <div>
          <label className="block text-xs font-semibold text-espresso mb-1">
            Mensaje para la comunidad
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Ej: Sábado de Reformer + Matcha ceremonial a las 11:30 AM. Cupo limitado 🌿"
            required
            maxLength={600}
            className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-beige-dark text-sm focus:outline-none focus:border-terracotta resize-none"
          />
          <span className="text-[10px] text-espresso-muted">{text.length}/600</span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-espresso mb-1">
            Etiqueta (opcional)
          </label>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {PRESET_BADGES.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBadge(badge === b ? '' : b)}
                className={`text-[10px] font-montserrat font-semibold px-2.5 py-1 rounded-full transition-colors ${
                  badge === b
                    ? 'bg-olive-deep text-cream'
                    : 'bg-beige/60 text-espresso-muted hover:bg-beige-dark'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            placeholder="O escribe una personalizada"
            maxLength={40}
            className="w-full px-3.5 py-2 rounded-xl bg-cream border border-beige-dark text-xs focus:outline-none focus:border-terracotta"
          />
        </div>

        {error && <p className="text-xs text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={posting || !text.trim()}
          className="w-full py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark disabled:opacity-50 text-cream text-sm font-semibold transition-all"
        >
          {posting ? 'Publicando…' : 'Publicar aviso'}
        </button>
      </form>

      {/* Lista */}
      <h3 className="text-sm font-semibold text-espresso mb-3">
        Avisos publicados ({posts.length})
      </h3>

      {loading ? (
        <div className="h-24 rounded-2xl bg-beige/50 animate-pulse" />
      ) : posts.length === 0 ? (
        <p className="text-sm text-espresso-muted">
          Sin avisos publicados aún. El primero que publiques aparecerá en el muro de todas las alumnas.
        </p>
      ) : (
        <div className="space-y-2">
          {posts.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-beige-dark bg-white p-4"
            >
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-semibold text-terracotta">Nook</span>
                {p.badge && (
                  <span className="text-[10px] font-montserrat px-2 py-0.5 rounded-full bg-olive-light text-olive-deep">
                    {p.badge}
                  </span>
                )}
                {p.auto_generated && (
                  <span className="text-[10px] font-montserrat px-2 py-0.5 rounded-full bg-beige text-espresso-muted">
                    auto · {p.badge}
                  </span>
                )}
                <span className="text-[10px] text-espresso-muted ml-auto">
                  {new Date(p.created_at).toLocaleString('es-MX', {
                    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
                  })}
                </span>
              </div>
              <p className="text-sm text-espresso leading-relaxed">{p.text}</p>
              {!p.auto_generated && (
                <div className="flex justify-end mt-2">
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-[11px] font-semibold text-espresso-muted hover:text-red-600 transition-colors"
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-espresso-muted mt-6">
        💡 Los posts con etiqueta <strong>auto · …</strong> los genera el sistema cuando alguien llega a su primera clase o un hito (25/50/100/200). No se pueden eliminar desde aquí.
      </p>
    </div>
  );
}