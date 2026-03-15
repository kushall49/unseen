'use client';

import { useEffect, useState } from 'react';
import { Post, RECIPIENT_COLORS, RECIPIENT_LABELS, DEAR_LABELS } from '@/types';
import { fetchFeatured } from '@/lib/firestore';
import FeltButton from '@/components/post/FeltButton';

export default function RightPanel() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetchFeatured(3).then(setPosts);
  }, []);

  const timeAgo = (date: Date) => {
    const h = (Date.now() - date.getTime()) / 3_600_000;
    if (h < 1)  return `${Math.floor(h * 60)}m ago`;
    if (h < 24) return `${Math.floor(h)}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  };

  return (
    <aside style={{
      position: 'sticky', top: 0, height: '100vh',
      overflowY: 'auto', padding: '32px 24px',
      borderLeft: '0.5px solid var(--border)',
      display: 'flex', flexDirection: 'column', gap: 20,
    }}>
      {/* About */}
      <div style={{
        background: 'var(--surface)',
        border: '0.5px solid var(--border)',
        borderRadius: 14, padding: 16,
      }}>
        <p style={{
          fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
          fontSize: 13, color: 'var(--text)', lineHeight: 1.7, marginBottom: 10,
        }}>
          Post a message you never sent — anonymously. Strangers tap &ldquo;felt&rdquo; if it resonated.
        </p>
        <p style={{ fontSize: 10, color: 'var(--hint)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          No names. No profiles. Forever anonymous.
        </p>
      </div>

      {/* Featured */}
      {posts.length > 0 && (
        <div>
          <p style={{
            fontSize: 10, fontWeight: 500, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'var(--hint)', marginBottom: 12,
          }}>
            felt by many
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {posts.map(post => (
              <div
                key={post.id}
                style={{
                  background: 'linear-gradient(135deg, rgba(201,169,255,0.06) 0%, rgba(255,158,181,0.04) 100%)',
                  border: '0.5px solid rgba(201,169,255,0.15)',
                  borderRadius: 12, padding: 14,
                }}
              >
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  fontSize: 9, fontWeight: 500, letterSpacing: '0.06em',
                  textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8,
                }}>
                  <span style={{
                    width: 4, height: 4, borderRadius: '50%',
                    background: RECIPIENT_COLORS[post.recipientTag],
                  }} />
                  {RECIPIENT_LABELS[post.recipientTag]}
                </div>
                <p style={{
                  fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
                  fontSize: 12, color: 'var(--text)', lineHeight: 1.7,
                  marginBottom: 2,
                }}>
                  <span style={{
                    display: 'block', fontSize: 9, fontFamily: "'DM Sans', sans-serif",
                    fontStyle: 'normal', fontWeight: 500, letterSpacing: '0.08em',
                    textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4,
                  }}>
                    {DEAR_LABELS[post.recipientTag]}
                  </span>
                  {post.content.length > 100 ? post.content.slice(0, 100) + '…' : post.content}
                </p>
                <div style={{ marginTop: 10, transform: 'scale(0.9)', transformOrigin: 'left' }}>
                  <FeltButton
                    postId={post.id}
                    initialCount={post.feltCount}
                    initialFelted={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <p style={{
        fontSize: 10, color: 'var(--hint)', lineHeight: 1.6,
        marginTop: 'auto', paddingTop: 20,
        borderTop: '0.5px solid var(--border)',
      }}>
        Built by Kushal L · MS Ramaiah, Bangalore
      </p>
    </aside>
  );
}
