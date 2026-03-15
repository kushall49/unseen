'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Sparkles, Clock, User, PenLine, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/authContext';

const NAV = [
  { href: '/',         label: 'feed',     icon: Home     },
  { href: '/featured', label: 'featured', icon: Sparkles },
  { href: '/capsule',  label: 'capsule',  icon: Clock    },
  { href: '/mine',     label: 'mine',     icon: User     },
];

interface Props {
  onWriteClick: () => void;
  onLoginClick: () => void;
}

export default function DesktopSidebar({ onWriteClick, onLoginClick }: Props) {
  const path = usePathname();
  const { user, logout, loading } = useAuth();

  return (
    <aside style={{
      position: 'sticky', top: 0, height: '100vh',
      display: 'flex', flexDirection: 'column',
      padding: '32px 24px',
      borderRight: '0.5px solid var(--border)',
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 40 }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: 'italic', fontWeight: 400,
          fontSize: 26, color: 'var(--text)',
          letterSpacing: '-0.01em',
        }}>
          unsent
        </h1>
        <p style={{ fontSize: 10, color: 'var(--hint)', letterSpacing: '0.08em', marginTop: 2 }}>
          messages you never sent
        </p>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', borderRadius: 10,
                textDecoration: 'none', transition: 'all 0.15s',
                background: active ? 'rgba(201,169,255,0.08)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--muted)',
              }}
            >
              <Icon size={16} />
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14, fontWeight: active ? 500 : 400,
                letterSpacing: '0.01em',
              }}>
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Auth section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
        {!loading && (
          <>
            {user ? (
              <>
                {/* User info */}
                <div style={{
                  background: 'rgba(201,169,255,0.08)',
                  border: '0.5px solid rgba(201,169,255,0.2)',
                  borderRadius: 10,
                  padding: '12px',
                  fontSize: 12,
                  color: 'var(--accent)',
                  fontWeight: 500,
                  textAlign: 'center',
                }}>
                  @{user.username}
                </div>

                {/* Logout button */}
                <motion.button
                  onClick={logout}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    background: 'transparent',
                    border: '0.5px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--muted)',
                    padding: '8px',
                    cursor: 'pointer',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 12,
                    transition: 'all 0.2s',
                  }}
                >
                  <LogOut size={13} />
                  logout
                </motion.button>
              </>
            ) : (
              <motion.button
                onClick={onLoginClick}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'rgba(201,169,255,0.12)',
                  border: '0.5px solid rgba(201,169,255,0.3)',
                  borderRadius: 10,
                  color: 'var(--accent)',
                  padding: '10px',
                  cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12,
                  fontWeight: 500,
                  transition: 'all 0.2s',
                }}
              >
                login / sign up
              </motion.button>
            )}
          </>
        )}
      </div>

      {/* Write button */}
      <motion.button
        onClick={onWriteClick}
        whileTap={{ scale: 0.97 }}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: 'var(--accent)', border: 'none',
          borderRadius: 12, padding: '12px 20px',
          color: '#0a0a0f', cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13, fontWeight: 500,
          transition: 'opacity 0.2s',
          width: '100%',
        }}
      >
        <PenLine size={14} />
        write
      </motion.button>
    </aside>
  );
}
