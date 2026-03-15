'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/lib/authContext';
import toast from 'react-hot-toast';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: Props) {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password || (mode === 'signup' && !username)) {
      toast.error('All fields required');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
        toast.success('Logged in!');
      } else {
        await signup(email, password, username);
        toast.success('Account created!');
      }
      onClose();
    } catch (err: any) {
      toast.error(err.message || 'Auth failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 300,
              background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(12px)',
            }}
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            style={{
              position: 'fixed', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 301, maxWidth: 400, width: '90%',
              background: 'var(--surface)',
              border: '0.5px solid var(--border)',
              borderRadius: 16, padding: 24,
            }}
          >
            <button onClick={onClose} style={{position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--muted)', fontSize: 20, cursor: 'pointer'}}>✕</button>
            <h2 className="font-message" style={{ fontSize: 20, marginBottom: 20 }}>{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{background: 'var(--surface2)', border: '0.5px solid var(--border)', borderRadius: 10, padding: '10px 14px', color: 'var(--text)', outline: 'none', fontFamily: "'DM Sans', sans-serif", fontSize: 14}} />
              {mode === 'signup' && (<input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} style={{background: 'var(--surface2)', border: '0.5px solid var(--border)', borderRadius: 10, padding: '10px 14px', color: 'var(--text)', outline: 'none', fontFamily: "'DM Sans', sans-serif", fontSize: 14}} />)}
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{background: 'var(--surface2)', border: '0.5px solid var(--border)', borderRadius: 10, padding: '10px 14px', color: 'var(--text)', outline: 'none', fontFamily: "'DM Sans', sans-serif", fontSize: 14}} />
            </div>
            <button onClick={handleSubmit} disabled={loading} style={{width: '100%', padding: 12, borderRadius: 10, background: 'var(--accent)', border: 'none', color: '#0a0a0f', fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, cursor: 'pointer', marginBottom: 12, opacity: loading ? 0.6 : 1}}>{loading ? 'Loading...' : mode === 'login' ? 'Login' : 'Create account'}</button>
            <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)' }}>{mode === 'login' ? "Don&apos;t have an account? " : 'Already have an account? '}<button onClick={() => {setMode(mode === 'login' ? 'signup' : 'login'); setEmail(''); setPassword(''); setUsername('');}} style={{background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline'}}>{mode === 'login' ? 'Sign up' : 'Log in'}</button></p>
            <p style={{marginTop: 16, fontSize: 11, color: 'var(--hint)', borderTop: '0.5px solid var(--border)', paddingTop: 12}}>Login is optional. You can still post anonymously without an account. When logged in, your username appears only on your own posts in &ldquo;My Unsent&rdquo;.</p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
