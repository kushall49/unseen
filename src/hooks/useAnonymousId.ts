'use client';

import { useEffect, useState } from 'react';
import { getAnonymousId } from '@/lib/anonymousId';

export function useAnonymousId() {
  const [id, setId] = useState('');
  useEffect(() => { setId(getAnonymousId()); }, []);
  return id;
}
