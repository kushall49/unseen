'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RecipientTag } from '@/types';
import { getAnonymousId } from '@/lib/anonymousId';
import { useAuth } from '@/lib/authContext';
import toast from 'react-hot-toast';

const RECIPIENTS: { value: RecipientTag; label: string }[] = [
  { value: 'ex',         label: 'an ex' },
  { value: 'parent',     label: 'a parent' },
  { value: 'pastSelf',   label: 'my past self' },
  { value: 'lostFriend', label: 'a friend i lost' },
  { value: 'stranger',   label: 'a stranger' },
  { value: 'you',        label: 'you' },
];

const SELF_HARM_WORDS = ['suicide', 'kill myself', 'end it all', 'want to die', 'self harm'];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onPosted: () => void;
}

export default function WriteSheet({ isOpen, onClose, onPosted }: Props) {
  const { user } = useAuth();
  const [selected, setSelected] = useState<RecipientTag>('ex');
  const [content, setContent]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [selfHarm, setSelfHarm] = useState(false);

  const checkSelfHarm = (text: string) => {
    setSelfHarm(SELF_HARM_WORDS.some(w => text.toLowerCase().includes(w)));
  };

  const handleSubmit = async () => {
    if (!content.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: content.trim(),
          recipientTag: selected,
          anonUserId: getAnonymousId(),
          userId: user?.uid,
          username: user?.username,
        }),
      });

      if (res.status === 422) {
        toast.error("This message can't be posted.");
        return;
      }
      if (!res.ok) throw new Error();

      setContent('');
      setSelected('ex');
      onClose();
      onPosted();
      toast.success(user ? `Posted as @${user.username} ✦` : 'Posted anonymously ✦', {
        style: {
          background: 'var(--surface2)',
          color: 'var(--text)',
          border: '0.5px solid var(--border)',
        }
      });
    } catch {
      toast.error('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 200,
              background: 'rgba(10,10,15,0.85)',
              backdropFilter: 'blur(12px)',
            }}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            style={{
              position: 'fixed', bottom: 0, left: 0, right: 0,
              zIndex: 201, maxWidth: 480, margin: '0 auto',
              background: 'var(--surface)',
              border: '0.5px solid var(--border)',
              borderRadius: '20px 20px 0 0',
              padding: '28px 20px 48px',
            }}
          >
            {/* Handle */}
            <div style={{
              width: 36, height: 4, background: 'var(--border-h)',
              borderRadius: 10, margin: '0 auto 24px',
            }} />

            {/* Title */}
            <p className="font-message" style={{ fontSize: 20, marginBottom: 20 }}>
              Write your unsent message
            </p>

            {/* Recipient grid */}
            <p style={{
              fontSize: 11, fontWeight: 500, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: 'var(--hint)', marginBottom: 10,
            }}>
              To...
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 20 }}>
              {RECIPIENTS.map(r => (
                <button
                  key={r.value}
                  onClick={() => setSelected(r.value)}
                  style={{
                    padding: '8px 6px', borderRadius: 10, textAlign: 'center',
                    fontFamily: "'DM Sans', sans-serif", fontSize: 12,
                    cursor: 'pointer', transition: 'all 0.2s', lineHeight: 1.4,
                    background: selected === r.value ? 'rgba(201,169,255,0.1)' : 'transparent',
                    border: `0.5px solid ${selected === r.value ? 'rgba(201,169,255,0.4)' : 'var(--border)'}`,
                    color: selected === r.value ? 'var(--accent)' : 'var(--muted)',
                  }}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {/* Textarea */}
            <textarea
              value={content}
              onChange={e => { setContent(e.target.value); checkSelfHarm(e.target.value); }}
              placeholder="I never got to tell you..."
              rows={5}
              style={{
                width: '100%', background: 'var(--surface2)',
                border: `0.5px solid ${content ? 'rgba(201,169,255,0.35)' : 'var(--border)'}`,
                borderRadius: 12, color: 'var(--text)',
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic', fontSize: 15, lineHeight: 1.75,
                padding: '14px 16px', resize: 'none', outline: 'none',
                marginBottom: 16, transition: 'border-color 0.2s',
              }}
            />

            {/* Self-harm resource */}
            {selfHarm && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  background: 'rgba(201,169,255,0.06)',
                  border: '0.5px solid rgba(201,169,255,0.2)',
                  borderRadius: 10, padding: '10px 14px', marginBottom: 16,
                  fontSize: 12, color: 'var(--muted)', lineHeight: 1.6,
                }}
              >
                You matter. If you&apos;re going through something hard, iCall is here —{' '}
                <a href="tel:9152987821" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
                  9152987821
                </a>
              </motion.div>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!content.trim() || loading}
              style={{
                width: '100%', padding: 14, borderRadius: 12,
                background: content.trim() ? 'var(--accent)' : 'var(--surface2)',
                border: 'none',
                color: content.trim() ? '#0a0a0f' : 'var(--hint)',
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
                cursor: content.trim() ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s',
              }}
            >
              {loading ? 'Posting...' : 'Post anonymously'}
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
