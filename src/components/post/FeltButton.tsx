'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toggleFelt } from '@/lib/firestore';
import { getAnonymousId } from '@/lib/anonymousId';
import toast from 'react-hot-toast';

interface Props {
  postId: string;
  initialCount: number;
  initialFelted: boolean;
}

export default function FeltButton({ postId, initialCount, initialFelted }: Props) {
  const [felted, setFelted]   = useState(initialFelted);
  const [count, setCount]     = useState(initialCount);
  const [loading, setLoading] = useState(false);

  const handleFelt = async () => {
    if (loading) return;
    setLoading(true);

    const prev = felted;
    setFelted(!prev);
    setCount(c => prev ? c - 1 : c + 1);

    try {
      const anonId = getAnonymousId();
      await toggleFelt(postId, anonId);
      if (!prev) toast('felt', {
        icon: '🫀',
        style: {
          background: 'var(--surface2)',
          color: 'var(--felt)',
          border: '0.5px solid rgba(255,107,149,0.3)',
          borderRadius: 100,
        }
      });
    } catch {
      setFelted(prev);
      setCount(c => prev ? c + 1 : c - 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      onClick={handleFelt}
      whileTap={{ scale: 0.95 }}
      style={{
        display: 'flex', alignItems: 'center', gap: 7,
        background: felted ? 'rgba(255,107,149,0.08)' : 'transparent',
        border: `0.5px solid ${felted ? 'rgba(255,107,149,0.5)' : 'var(--border)'}`,
        borderRadius: 100, padding: '6px 14px 6px 10px',
        cursor: 'pointer', color: felted ? 'var(--felt)' : 'var(--muted)',
        fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        transition: 'all 0.2s',
      }}
    >
      <motion.svg
        viewBox="0 0 24 24"
        width={14} height={14}
        stroke={felted ? 'var(--felt)' : 'currentColor'}
        strokeWidth={1.5}
        fill={felted ? 'var(--felt)' : 'none'}
        strokeLinecap="round"
        animate={felted ? { scale: [1, 1.5, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </motion.svg>
      {count} felt this
    </motion.button>
  );
}
