export default function LoadingSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '0 20px' }}>
      {[1, 2, 3].map(i => (
        <div
          key={i}
          style={{
            background: 'var(--surface)',
            border: '0.5px solid var(--border)',
            borderRadius: 14, padding: 20,
            animation: 'pulse 1.5s ease-in-out infinite',
          }}
        >
          <div style={{ width: 80, height: 8, background: 'var(--surface2)', borderRadius: 4, marginBottom: 16 }} />
          <div style={{ width: '100%', height: 8, background: 'var(--surface2)', borderRadius: 4, marginBottom: 8 }} />
          <div style={{ width: '80%', height: 8, background: 'var(--surface2)', borderRadius: 4, marginBottom: 8 }} />
          <div style={{ width: '60%', height: 8, background: 'var(--surface2)', borderRadius: 4, marginBottom: 20 }} />
          <div style={{ width: 90, height: 28, background: 'var(--surface2)', borderRadius: 100 }} />
        </div>
      ))}
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  );
}
