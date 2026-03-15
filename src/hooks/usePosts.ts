'use client';

import { useEffect, useState } from 'react';
import { Post, RecipientTag } from '@/types';
import { subscribeFeed } from '@/lib/firestore';

export function usePosts(filter?: RecipientTag) {
  const [posts, setPosts]     = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeFeed(data => {
      setPosts(data);
      setLoading(false);
    }, filter);
    return () => unsub();
  }, [filter]);

  return { posts, loading };
}
