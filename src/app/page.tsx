'use client';

import { useState, useEffect } from 'react';
import { Post, RecipientTag } from '@/types';
import { subscribeFeed, reportPost } from '@/lib/firestore';
import { getAnonymousId } from '@/lib/anonymousId';
import PostCard from '@/components/post/PostCard';
import WriteSheet from '@/components/write/WriteSheet';
import Header from '@/components/layout/Header';
import FilterPills from '@/components/layout/FilterPills';
import BottomNav from '@/components/layout/BottomNav';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

export default function Home() {
  const [posts, setPosts]     = useState<Post[]>([]);
  const [filter, setFilter]   = useState<RecipientTag | undefined>();
  const [writeOpen, setWrite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [anonId, setAnonId]   = useState('');
  const [reportTarget, setReportTarget] = useState<string | null>(null);

  useEffect(() => { setAnonId(getAnonymousId()); }, []);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeFeed(data => {
      setPosts(data);
      setLoading(false);
    }, filter);
    return () => unsub();
  }, [filter]);

  const handleReport = async (postId: string) => {
    if (!anonId) return;
    await reportPost(postId, anonId, 'inappropriate');
    setReportTarget(null);
  };

  return (
    <main style={{ minHeight: '100vh', paddingBottom: 80 }}>
      {/* Mobile header — hidden on desktop via CSS */}
      <Header onWriteClick={() => setWrite(true)} />
      <FilterPills active={filter} onChange={setFilter} />

      <p style={{
        fontSize: 11, fontWeight: 400, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: 'var(--hint)',
        padding: '20px 20px 10px',
      }}>
        {filter
          ? `messages to ${filter === 'ex' ? 'an ex' : filter.replace('pastSelf', 'past self').replace('lostFriend', 'a lost friend')}`
          : 'all messages'}
      </p>

      {loading ? (
        <LoadingSkeleton />
      ) : (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {posts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onLongPress={() => setReportTarget(post.id)}
            />
          ))}
          {posts.length === 0 && (
            <div style={{
              textAlign: 'center', padding: '60px 20px',
              color: 'var(--hint)',
              fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
            }}>
              No messages here yet.<br />Be the first to leave one.
            </div>
          )}
        </div>
      )}

      {/* Report sheet */}
      {reportTarget && (
        <div
          onClick={() => setReportTarget(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 300,
            background: 'rgba(10,10,15,0.7)', display: 'flex',
            alignItems: 'flex-end', justifyContent: 'center',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: 'var(--surface)', border: '0.5px solid var(--border)',
              borderRadius: '16px 16px 0 0', padding: '20px 20px 40px',
              width: '100%', maxWidth: 480,
            }}
          >
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 16 }}>
              Report this post as...
            </p>
            {(['harmful', 'spam', 'inappropriate'] as const).map(reason => (
              <button
                key={reason}
                onClick={() => handleReport(reportTarget)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  padding: '12px 0', background: 'none', border: 'none',
                  borderBottom: '0.5px solid var(--border)',
                  color: 'var(--text)', fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14, cursor: 'pointer',
                }}
              >
                {reason}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile write sheet */}
      <WriteSheet
        isOpen={writeOpen}
        onClose={() => setWrite(false)}
        onPosted={() => setWrite(false)}
      />
      <BottomNav active="feed" />
    </main>
  );
}
