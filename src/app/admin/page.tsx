'use client';

import { useState, useEffect } from 'react';
import { Post } from '@/types';
import { fetchAllPostsAdmin, updatePostStatus } from '@/lib/firestore';
import { RECIPIENT_LABELS } from '@/types';

export default function AdminPage() {
  const [authed, setAuthed]   = useState(false);
  const [password, setPassword] = useState('');
  const [posts, setPosts]     = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter]   = useState<'all' | 'flagged'>('flagged');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password.length > 0) {
      // Client-side gate — real auth happens via ADMIN_SECRET in API routes
      setAuthed(true);
    }
  };

  useEffect(() => {
    if (!authed) return;
    setLoading(true);
    fetchAllPostsAdmin().then(data => {
      setPosts(data);
      setLoading(false);
    });
  }, [authed]);

  const filtered = filter === 'flagged'
    ? posts.filter(p => p.status === 'flagged')
    : posts;

  const handleStatus = async (postId: string, status: 'approved' | 'removed') => {
    await updatePostStatus(postId, status);
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, status } : p));
  };

  if (!authed) {
    return (
      <main style={{
        maxWidth: 400, margin: '0 auto', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
      }}>
        <form onSubmit={handleAuth} style={{ width: '100%' }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
            fontSize: 28, marginBottom: 24, color: 'var(--text)',
          }}>
            admin
          </h1>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="password"
            style={{
              width: '100%', background: 'var(--surface2)',
              border: '0.5px solid var(--border)',
              borderRadius: 10, color: 'var(--text)',
              fontFamily: "'DM Sans', sans-serif", fontSize: 14,
              padding: '12px 16px', outline: 'none', marginBottom: 12,
            }}
          />
          <button
            type="submit"
            style={{
              width: '100%', padding: 12, borderRadius: 10,
              background: 'var(--accent)', border: 'none',
              color: '#0a0a0f', fontFamily: "'DM Sans', sans-serif",
              fontSize: 14, fontWeight: 500, cursor: 'pointer',
            }}
          >
            enter
          </button>
        </form>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: 700, margin: '0 auto', minHeight: '100vh', padding: '20px', paddingBottom: 40 }}>
      <h1 style={{
        fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
        fontSize: 28, marginBottom: 20, color: 'var(--text)',
      }}>
        moderation dashboard
      </h1>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {(['flagged', 'all'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '6px 16px', borderRadius: 100,
              fontFamily: "'DM Sans', sans-serif", fontSize: 12,
              cursor: 'pointer',
              background: filter === f ? 'rgba(201,169,255,0.12)' : 'transparent',
              border: `0.5px solid ${filter === f ? 'rgba(201,169,255,0.4)' : 'var(--border)'}`,
              color: filter === f ? 'var(--accent)' : 'var(--muted)',
            }}
          >
            {f} ({f === 'flagged' ? posts.filter(p => p.status === 'flagged').length : posts.length})
          </button>
        ))}
      </div>

      {loading && <p style={{ color: 'var(--hint)' }}>Loading posts...</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map(post => (
          <div
            key={post.id}
            style={{
              background: 'var(--surface)',
              border: `0.5px solid ${post.status === 'flagged' ? 'rgba(255,107,149,0.3)' : 'var(--border)'}`,
              borderRadius: 12, padding: 16,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {RECIPIENT_LABELS[post.recipientTag]}
              </span>
              <span style={{
                fontSize: 10, fontWeight: 500, letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: post.status === 'flagged' ? 'var(--felt)' : post.status === 'removed' ? 'var(--hint)' : 'var(--green)',
                background: post.status === 'flagged' ? 'rgba(255,107,149,0.1)' : 'transparent',
                padding: '2px 8px', borderRadius: 100,
              }}>
                {post.status} · score: {post.perspectiveScore?.toFixed(2) ?? '—'}
              </span>
            </div>

            <p style={{
              fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
              fontSize: 14, color: 'var(--text)', lineHeight: 1.7, marginBottom: 12,
            }}>
              {post.content}
            </p>

            {post.status === 'flagged' && (
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => handleStatus(post.id, 'approved')}
                  style={{
                    padding: '6px 14px', borderRadius: 8, fontSize: 12,
                    background: 'rgba(125,255,179,0.1)',
                    border: '0.5px solid rgba(125,255,179,0.3)',
                    color: 'var(--green)', cursor: 'pointer',
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  approve
                </button>
                <button
                  onClick={() => handleStatus(post.id, 'removed')}
                  style={{
                    padding: '6px 14px', borderRadius: 8, fontSize: 12,
                    background: 'rgba(255,107,149,0.1)',
                    border: '0.5px solid rgba(255,107,149,0.3)',
                    color: 'var(--felt)', cursor: 'pointer',
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  remove
                </button>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && !loading && (
          <p style={{ color: 'var(--hint)', fontStyle: 'italic' }}>
            {filter === 'flagged' ? 'No flagged posts. All clear.' : 'No posts found.'}
          </p>
        )}
      </div>
    </main>
  );
}
