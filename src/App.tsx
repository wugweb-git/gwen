function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f4f4f4',
      fontFamily: "'Inter Tight', -apple-system, BlinkMacSystemFont, sans-serif",
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          background: '#e8e8e8',
          borderRadius: '999px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase' as const,
          letterSpacing: '0.1em',
          marginBottom: '24px',
          color: '#636363'
        }}>
          jokula.com design audit
        </div>

        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          lineHeight: 1.06,
          marginBottom: '16px',
          color: '#262626'
        }}>
          Pattern Library
        </h1>

        <p style={{
          fontSize: '18px',
          color: '#636363',
          maxWidth: '600px',
          margin: '0 auto 48px',
          lineHeight: 1.6
        }}>
          All patterns from jokula.com — native + Wugweb style
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '48px'
        }}>
          <a
            href="/jokula-native.html"
            style={{
              display: 'block',
              padding: '32px',
              background: '#ffffff',
              border: '1px solid #e8e8e8',
              borderRadius: '20px',
              textDecoration: 'none',
              color: '#262626',
              transition: 'all 0.32s cubic-bezier(.2,.7,.2,1)',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)'
              e.currentTarget.style.boxShadow = '0 20px 48px rgba(20,20,20,0.18)'
              e.currentTarget.style.borderColor = '#0062b8'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
              e.currentTarget.style.borderColor = '#e8e8e8'
            }}
          >
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#e63946',
              marginBottom: '16px'
            }} />
            <h2 style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              marginBottom: '8px'
            }}>
              Native Patterns
            </h2>
            <p style={{
              fontSize: '14px',
              color: '#636363',
              lineHeight: 1.5
            }}>
              All Jokula layouts as they appear — homepage, projects, case studies, services, articles, contact, 404
            </p>
          </a>

          <a
            href="/wugweb-version.html"
            style={{
              display: 'block',
              padding: '32px',
              background: '#ffffff',
              border: '1px solid #e8e8e8',
              borderRadius: '20px',
              textDecoration: 'none',
              color: '#262626',
              transition: 'all 0.32s cubic-bezier(.2,.7,.2,1)',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)'
              e.currentTarget.style.boxShadow = '0 20px 48px rgba(20,20,20,0.18)'
              e.currentTarget.style.borderColor = '#0062b8'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
              e.currentTarget.style.borderColor = '#e8e8e8'
            }}
          >
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#0062b8',
              marginBottom: '16px'
            }} />
            <h2 style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              marginBottom: '8px'
            }}>
              Wugweb Style
            </h2>
            <p style={{
              fontSize: '14px',
              color: '#636363',
              lineHeight: 1.5
            }}>
              Same patterns with Wugweb tokens — rounded corners, Inter Tight, service colors, header
            </p>
          </a>
        </div>

        <p style={{
          fontSize: '12px',
          color: '#7d7d7d',
          lineHeight: 1.8
        }}>
          Audited: jokula.com · /projects · /services · /articles · /contact<br />
          Case studies: HÍ · Volcano Express · Sólar · Walmart
        </p>
      </div>
    </div>
  )
}

export default App
