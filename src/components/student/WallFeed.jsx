import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useApp } from '../../context/AppContext';
import MonitoAvatar from '../brand/MonitoAvatar';

const BADGE_LABELS = {
  PRIMERA_CLASE: 'Primera clase',
  MILESTONE_25: '25 clases',
  MILESTONE_50: '50 clases',
  MILESTONE_100: '100 clases',
  MILESTONE_200: '200 clases',
};

export default function WallFeed() {
  const { profile } = useApp();
  const [posts, setPosts] = useState([]);
  const [hugs, setHugs] = useState({});
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  async function loadPosts() {
    setLoading(true);
    let query = supabase
      .from('wall_posts')
      .select(`
        *,
        member:member_id (id, name, avatar),
        author:author_id (id, name, avatar)
      `)
      .order('created_at', { ascending: false })
      .limit(30);

    if (filter === 'nook') query = query.eq('author_type', 'nook');
    else if (filter === 'community') query = query.eq('author_type', 'member');

    const { data } = await query;
    setPosts(data || []);

    if (profile) {
      const { data: myHugs } = await supabase
        .from('wall_hugs')
        .select('post_id')
        .eq('member_id', profile.id);
      const map = {};
      (myHugs || []).forEach((h) => { map[h.post_id] = true; });
      setHugs(map);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  async function toggleHug(postId) {
    if (!profile) return;
    const hasHug = hugs[postId];
    if (hasHug) {
      await supabase.from('wall_hugs').delete().eq('post_id', postId).eq('member_id', profile.id);
    } else {
      await supabase.from('wall_hugs').insert({ post_id: postId, member_id: profile.id });
    }
    await loadPosts();
  }

  return (
    <div>
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {[
          { id: 'all', label: 'Todo' },
          { id: 'nook', label: 'Nook' },
          { id: 'community', label: 'Comunidad' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
              filter === f.id ? 'bg-terracotta text-cream' : 'bg-beige/60 text-espresso hover:bg-beige-dark'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-beige/50 animate-pulse" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="text-sm text-espresso-muted text-center py-8">
          Aún no hay publicaciones.
        </p>
      ) : (
        <div className="space-y-4">
          {posts.map((p) => (
            <article key={p.id} className="rounded-2xl border border-beige-dark bg-white p-5">
              <header className="flex items-center gap-3 mb-3">
                {p.author_type === 'nook' ? (
                  <div className="w-10 h-10 rounded-full bg-terracotta flex items-center justify-center text-cream font-display text-sm">
                    N
                  </div>
                ) : (
                  <MonitoAvatar
                    avatar={p.author?.avatar || p.member?.avatar || {}}
                    size="w-10 h-10"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-espresso">
                      {p.author_type === 'nook' ? 'Nook Pilates' : p.author?.name || 'Alumna'}
                    </span>
                    {p.badge && (
                      <span className="text-[10px] font-montserrat font-semibold px-2 py-0.5 rounded-full bg-terracotta-light text-terracotta">
                        {BADGE_LABELS[p.badge] || p.badge}
                      </span>
                    )}
                  </div>
                  {p.modality && (
                    <p className="text-[11px] font-montserrat text-espresso-muted">{p.modality}</p>
                  )}
                </div>
              </header>

              <p className="text-sm text-espresso leading-relaxed">{p.text}</p>

              {p.stamps && p.stamps.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {p.stamps.map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-montserrat font-semibold px-2 py-1 rounded-full bg-olive-light text-olive-deep"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <footer className="flex items-center gap-3 mt-4 pt-3 border-t border-beige">
                <button
                  onClick={() => toggleHug(p.id)}
                  className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                    hugs[p.id] ? 'text-terracotta' : 'text-espresso-muted hover:text-terracotta'
                  }`}
                >
                  <span>{hugs[p.id] ? '💚' : '🤍'}</span>
                  <span>{p.hugs ?? 0}</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}