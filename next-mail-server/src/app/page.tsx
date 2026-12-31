export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '12px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#a1a1aa' }}>
          Next.js · Nodemailer
        </p>
        <h1 style={{ fontSize: '24px', margin: '8px 0' }}>Portfolio Mail API</h1>
        <p style={{ fontSize: '14px', color: '#a1a1aa' }}>
          POST <code>/api/contact</code> · GET <code>/api/health</code>
        </p>
      </div>
    </main>
  );
}
