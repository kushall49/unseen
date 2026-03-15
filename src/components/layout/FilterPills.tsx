'use client';

import { RecipientTag } from '@/types';

const PILLS: { value: RecipientTag | undefined; label: string }[] = [
  { value: undefined,     label: 'all' },
  { value: 'ex',         label: 'an ex' },
  { value: 'parent',     label: 'a parent' },
  { value: 'pastSelf',   label: 'past self' },
  { value: 'lostFriend', label: 'lost friend' },
  { value: 'stranger',   label: 'stranger' },
  { value: 'you',        label: 'you' },
];

interface Props {
  active: RecipientTag | undefined;
  onChange: (v: RecipientTag | undefined) => void;
}

export default function FilterPills({ active, onChange }: Props) {
  return (
    <div style={{
      display: 'flex', gap: 8, padding: '12px 20px',
      overflowX: 'auto', scrollbarWidth: 'none',
    }}>
      {PILLS.map(p => (
        <button
          key={p.label}
          onClick={() => onChange(p.value)}
          style={{
            padding: '5px 14px', borderRadius: 100, whiteSpace: 'nowrap',
            fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 500,
            letterSpacing: '0.04em', cursor: 'pointer', transition: 'all 0.2s',
            background: active === p.value ? 'rgba(201,169,255,0.12)' : 'transparent',
            border: `0.5px solid ${active === p.value ? 'rgba(201,169,255,0.4)' : 'var(--border)'}`,
            color: active === p.value ? 'var(--accent)' : 'var(--muted)',
          }}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
