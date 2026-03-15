'use client';

import { motion } from 'framer-motion';
import { PenLine } from 'lucide-react';

interface Props {
  onWriteClick: () => void;
}

export default function Header({ onWriteClick }: Props) {
  return (
    <header className="mobile-only" style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,10,15,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '0.5px solid var(--border)',
      padding: '16px 20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: 'italic', fontWeight: 400,
          fontSize: 22, color: 'var(--text)',
          letterSpacing: '-0.01em',
        }}>
          unsent
        </h1>
        <p style={{ fontSize: 10, color: 'var(--hint)', letterSpacing: '0.08em', marginTop: 1 }}>
          messages you never sent
        </p>
      </div>

      <motion.button
        onClick={onWriteClick}
        whileTap={{ scale: 0.95 }}
        style={{
          display: 'flex', alignItems: 'center', gap: 7,
          background: 'var(--surface2)',
          border: '0.5px solid var(--border-h)',
          borderRadius: 100, padding: '8px 16px',
          color: 'var(--accent)', cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 12, fontWeight: 500,
          transition: 'all 0.2s',
        }}
      >
        <PenLine size={13} />
        write
      </motion.button>
    </header>
  );
}
