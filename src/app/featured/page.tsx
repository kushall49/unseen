'use client';

import { useState, useEffect } from 'react';
import { Post } from '@/types';
import { fetchFeatured } from '@/lib/firestore';
import PostCard from '@/components/post/PostCard';
import BottomNav from '@/components/layout/BottomNav';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

export default function FeaturedPage() {
  const [posts, setPosts]     = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeatured().then(data => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  return (
    <main style={{ minHeight: '100vh', paddingBottom: 80 }}>

      <div style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '0.5px solid var(--border)', padding: '16px 20px',
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
          fontWeight: 400, fontSize: 22, color: 'var(--text)',
        }}>
          felt by many
        </h1>
        <p style={{ fontSize: 10, color: 'var(--hint)', letterSpacing: '0.08em', marginTop: 1 }}>
          posts that resonated the most
        </p>
      </div>

      <p style={{
        fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
        color: 'var(--hint)', padding: '20px 20px 10px',
      }}>
        {posts.length} featured posts
      </p>

      {loading ? (
        <LoadingSkeleton />
      ) : (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
          {posts.length === 0 && (
            <div style={{
              textAlign: 'center', padding: '60px 20px',
              color: 'var(--hint)',
              fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
            }}>
              No featured posts yet.<br />Posts with 10+ felts appear here.
            </div>
          )}
        </div>
      )}

      <BottomNav active="featured" />
    </main>
  );
}
