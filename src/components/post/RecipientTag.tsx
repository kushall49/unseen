'use client';

import type { RecipientTag } from '@/types';
import { RECIPIENT_COLORS, RECIPIENT_LABELS } from '@/types';

interface Props {
  tag: RecipientTag;
}

export default function RecipientTag({ tag }: Props) {
  const color = RECIPIENT_COLORS[tag];
  const label = RECIPIENT_LABELS[tag];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontSize: 10, fontWeight: 500, letterSpacing: '0.06em',
      textTransform: 'uppercase', color: 'var(--muted)',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: color }} />
      {label}
    </span>
  );
}
