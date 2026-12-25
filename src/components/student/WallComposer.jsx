import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useApp } from '../../context/AppContext';

const STAMPS = ['Paciencia infinita', 'Corrección precisa', 'Gran energía', 'Cuidado postural'];

export default function WallComposer({ onPosted }) {
  const { profile } = useApp();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [stamps, setStamps] = useState(['Paciencia infinita']);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');

  const toggleStamp = (s) =>
    setStamps((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profile || !text.trim()) return;
    setPosting(true);
    setError('');
    try {
      const { error: err } = await supabase.from('wall_posts').insert({
        author_type: 'member',
        author_id: profile.id,
        member_id: profile.id,
        modality: 'Comunidad Nook',
        text: text.trim(),
        stamps,
      });
      if (err) throw err;
      setText('');
      setStamps(['Paciencia infinita']);
      setOpen(false);
      onPosted?.();
    } catch (err) {
      setError(err?.message || 'Error al publicar');
    } finally {
      setPosting(false);
    }
  };

  if (!profile) return null;

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full mb-4 py-3 rounded-2xl border-2 border-dashed border-beige-dark hover:border-terracotta text-espresso-muted hover:text-terracotta text-sm font-semibold transition-colors"
      >
        ✍️ Comparte tu experiencia en el muro
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-2xl border border-beige-dark bg-white p-5 space-y-4"
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="¿Cómo te sentiste hoy en el reformer?"
        required
        maxLength={500}
        className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-beige-dark text-sm focus:outline-none focus:border-terracotta resize-none"
      />

      <div>
        <span className="text-[11px] font-semibold text-espresso mb-1.5 block">
          Stamps para tu coach
        </span>
        <div className="flex flex-wrap gap-1.5">
          {STAMPS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleStamp(s)}
              className={`text-[10px] font-montserrat font-semibold px-2.5 py-1.5 rounded-full transition-colors ${
                stamps.includes(s)
                  ? 'bg-olive-deep text-cream'
                  : 'bg-beige/60 text-espresso-muted hover:bg-beige-dark'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => { setOpen(false); setError(''); }}
          className="flex-1 py-2.5 rounded-xl bg-beige text-espresso text-sm font-semibold"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={posting || !text.trim()}
          className="flex-1 py-2.5 rounded-xl bg-terracotta hover:bg-terracotta-dark disabled:opacity-50 text-cream text-sm font-semibold"
        >
          {posting ? 'Publicando…' : 'Publicar'}
        </button>
      </div>
    </form>
  );
}