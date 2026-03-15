'use client';

import { motion } from 'framer-motion';
import { Post, RECIPIENT_LABELS, RECIPIENT_COLORS, DEAR_LABELS } from '@/types';
import FeltButton from './FeltButton';

interface Props {
  post: Post;
  initialFelted?: boolean;
  onLongPress?: () => void;
}

export default function PostCard({ post, initialFelted = false, onLongPress }: Props) {
  const tagColor = RECIPIENT_COLORS[post.recipientTag];
  const tagLabel = RECIPIENT_LABELS[post.recipientTag];
  const dearLabel = DEAR_LABELS[post.recipientTag];

  const timeAgo = (date: Date) => {
    const h = (Date.now() - date.getTime()) / 3_600_000;
    if (h < 1)  return `${Math.floor(h * 60)}m ago`;
    if (h < 24) return `${Math.floor(h)}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onContextMenu={e => { e.preventDefault(); onLongPress?.(); }}
      style={{
        background: post.featured
          ? 'linear-gradient(135deg, rgba(201,169,255,0.06) 0%, rgba(255,158,181,0.04) 100%)'
          : 'var(--surface)',
        border: `0.5px solid ${post.featured ? 'rgba(201,169,255,0.2)' : 'var(--border)'}`,
        borderRadius: 14,
        padding: '20px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Shimmer overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 60%)',
      }} />

      {/* Featured badge */}
      {post.featured && (
        <span style={{
          position: 'absolute', top: 16, right: 16,
          fontSize: 10, fontWeight: 500, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: 'var(--accent)',
          background: 'rgba(201,169,255,0.1)',
          border: '0.5px solid rgba(201,169,255,0.25)',
          borderRadius: 100, padding: '3px 9px',
        }}>
          felt by many
        </span>
      )}

      {/* Recipient tag */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        fontSize: 10, fontWeight: 500, letterSpacing: '0.06em',
        textTransform: 'uppercase', color: 'var(--muted)',
        marginBottom: 12,
      }}>
        <span style={{
          width: 5, height: 5, borderRadius: '50%',
          background: tagColor, flexShrink: 0,
        }} />
        {tagLabel}
      </div>

      {/* Message body */}
      <div className="font-message" style={{ marginBottom: 16 }}>
        <span style={{
          display: 'block', marginBottom: 6,
          fontFamily: "'DM Sans', sans-serif",
          fontStyle: 'normal', fontWeight: 500,
          fontSize: 11, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: 'var(--muted)',
        }}>
          {dearLabel}
        </span>
        <span style={{ fontSize: 15, color: 'var(--text)' }}>
          {post.content}
        </span>
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FeltButton
            postId={post.id}
            initialCount={post.feltCount}
            initialFelted={initialFelted}
          />
          {post.username && (
            <span style={{
              fontSize: 10,
              color: 'var(--accent)',
              fontWeight: 500,
              letterSpacing: '0.05em',
            }}>
              — @{post.username}
            </span>
          )}
        </div>
        <span style={{ fontSize: 11, color: 'var(--hint)' }}>
          {post.createdAt ? timeAgo(new Date(post.createdAt as unknown as string)) : 'just now'}
        </span>
      </div>
    </motion.article>
  );
}
