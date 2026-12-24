function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      color: 'white',
      fontFamily: "'Inter', -apple-system, sans-serif",
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '600px' }}>
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '100px',
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: '24px',
          color: 'rgba(255,255,255,0.5)'
        }}>
          jokula.com design audit
        </div>

        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          marginBottom: '16px'
        }}>
          Pattern Library
        </h1>

        <p style={{
          fontSize: '1rem',
          color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.6,
          marginBottom: '40px'
        }}>
          All patterns from jokula.com — native + Wugweb style
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <a
            href="/jokula-native.html"
            style={{
              display: 'block',
              padding: '20px 28px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              textDecoration: 'none',
              color: 'white',
              transition: 'all 0.2s',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.borderColor = '#e63946'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#e63946' }} />
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                Native Patterns
              </h2>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.6, lineHeight: 1.5 }}>
              All Jokula layouts as they appear — homepage, projects, case studies, services, articles, contact, 404
            </p>
          </a>

          <a
            href="/wugweb-version.html"
            style={{
              display: 'block',
              padding: '20px 28px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              textDecoration: 'none',
              color: 'white',
              transition: 'all 0.2s',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.borderColor = 'hsl(210, 80%, 50%)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'hsl(210, 80%, 50%)' }} />
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                Wugweb Style
              </h2>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.6, lineHeight: 1.5 }}>
              Same patterns with Wugweb tokens — rounded corners, Space Grotesk, service colors, header
            </p>
          </a>
        </div>

        <p style={{
          fontSize: '0.75rem',
          opacity: 0.3,
          marginTop: '48px',
          lineHeight: 1.6
        }}>
          Audited: jokula.com · /projects · /services · /articles · /contact
          <br />
          Case studies: HÍ · Volcano Express · Sólar · Walmart
        </p>
      </div>
    </div>
  )
}

export default App
