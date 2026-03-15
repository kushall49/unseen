'use client';

import Link from 'next/link';
import { Home, Sparkles, Clock, User } from 'lucide-react';

type Tab = 'feed' | 'featured' | 'capsule' | 'mine';

const TABS: { id: Tab; label: string; href: string; icon: React.ReactNode }[] = [
  { id: 'feed',     label: 'feed',     href: '/',         icon: <Home     size={18} /> },
  { id: 'featured', label: 'featured', href: '/featured', icon: <Sparkles size={18} /> },
  { id: 'capsule',  label: 'capsule',  href: '/capsule',  icon: <Clock    size={18} /> },
  { id: 'mine',     label: 'mine',     href: '/mine',     icon: <User     size={18} /> },
];

interface Props { active: Tab; }

export default function BottomNav({ active }: Props) {
  return (
    <nav className="mobile-only" style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      maxWidth: 480, margin: '0 auto',
      background: 'rgba(10,10,15,0.92)',
      backdropFilter: 'blur(20px)',
      borderTop: '0.5px solid var(--border)',
      display: 'flex',
      paddingBottom: 'env(safe-area-inset-bottom, 12px)',
      zIndex: 100,
    }}>
      {TABS.map(t => (
        <Link
          key={t.id}
          href={t.href}
          style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 4, padding: '10px 0 8px',
            textDecoration: 'none',
            color: active === t.id ? 'var(--accent)' : 'var(--hint)',
            transition: 'color 0.2s',
          }}
        >
          {t.icon}
          <span style={{ fontSize: 9, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {t.label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
