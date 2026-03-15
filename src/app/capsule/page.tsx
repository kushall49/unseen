'use client';

import BottomNav from '@/components/layout/BottomNav';

const YEARS = [2023, 2024, 2025];

export default function CapsulePage() {
  return (
    <main style={{ minHeight: '100vh', paddingBottom: 80 }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '0.5px solid var(--border)', padding: '16px 20px',
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
          fontWeight: 400, fontSize: 22, color: 'var(--text)',
        }}>
          time capsule
        </h1>
        <p style={{ fontSize: 10, color: 'var(--hint)', letterSpacing: '0.08em', marginTop: 1 }}>
          messages from years past
        </p>
      </div>

      <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {YEARS.map(year => (
          <div
            key={year}
            style={{
              background: 'var(--surface)', border: '0.5px solid var(--border)',
              borderRadius: 14, padding: '20px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}
          >
            <div>
              <p style={{
                fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
                fontSize: 24, color: 'var(--text)',
              }}>
                {year}
              </p>
              <p style={{ fontSize: 11, color: 'var(--hint)', marginTop: 2 }}>
                messages from this year
              </p>
            </div>
            <span style={{
              fontSize: 10, fontWeight: 500, letterSpacing: '0.08em',
              textTransform: 'uppercase', color: 'var(--hint)',
              background: 'var(--surface2)', border: '0.5px solid var(--border)',
              borderRadius: 100, padding: '4px 10px',
            }}>
              archive
            </span>
          </div>
        ))}

        <p style={{
          textAlign: 'center', marginTop: 24,
          fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
          fontSize: 13, color: 'var(--hint)', lineHeight: 1.8,
        }}>
          Some things are better left<br />in the year they were written.
        </p>
      </div>

      <BottomNav active="capsule" />
    </main>
  );
}
