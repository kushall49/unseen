'use client';

import { useState } from 'react';
import { toggleFelt } from '@/lib/firestore';
import { getAnonymousId } from '@/lib/anonymousId';

export function useFelt(postId: string, initialCount: number, initialFelted: boolean) {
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
    } catch {
      setFelted(prev);
      setCount(c => prev ? c + 1 : c - 1);
    } finally {
      setLoading(false);
    }
  };

  return { felted, count, loading, handleFelt };
}
