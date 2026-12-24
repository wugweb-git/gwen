import { useState } from 'react'

function App() {
  const [hovered, setHovered] = useState<string | null>(null)

  const files = [
    {
      id: 'native',
      title: 'Jokula Native Patterns',
      subtitle: 'Complete design system & pattern library',
      description: 'Every layout, component, pattern, and use case extracted from 10+ pages of jokula.com. Includes full theme documentation, CSS variables, Webflow custom attributes, responsive strategy, and all 4 case study variants.',
      url: '/jokula-native.html',
      color: '#1a1a1a',
      accent: '#e63946',
      tags: ['Design System', 'Pattern Library', 'Theme Docs', '24 Sections'],
      pages: ['Homepage', 'Projects Index', 'Services', 'Articles', 'Article Single', 'Contact', '404', 'Case Studies ×4']
    },
    {
      id: 'wugweb',
      title: 'Wugweb × Jokula',
      subtitle: 'Jokula patterns rebuilt in Wugweb style',
      description: 'All Jokula layout patterns reinterpreted using Wugweb.com\'s design language — Space Grotesk + Inter fonts, HSL service colors, scattered logo tiles, tag fields, and portfolio cards. Media assets from cdn.wugweb.com.',
      url: '/wugweb-version.html',
      color: '#fafaf9',
      accent: 'hsl(210, 80%, 50%)',
      tags: ['Wugweb Style', 'Space Grotesk', 'Service Colors', '14 Patterns'],
      pages: ['Hero', 'Intro + Venn', 'Services (Tag Field)', 'Work Grid', 'Logo Scatter', 'Case Study Variants', 'Blog Cards', 'Mega Ticker', 'Contact']
    },
    {
      id: 'casestudy',
      title: 'Case Study Reference',
      subtitle: 'Template anatomy for all 4 case study variants',
      description: 'Structural diagrams and component breakdowns for Brand, UX/Enterprise, Full, and Interactive case study variants. Includes a build checklist to decide which variant to use for your project.',
      url: '/case-study-ref.html',
      color: '#f5f0eb',
      accent: '#2a9d8f',
      tags: ['Templates', 'Anatomy', 'Build Checklist', '4 Variants'],
      pages: ['Universal Anatomy', 'Brand CS (Sólar)', 'UX CS (Walmart)', 'Full CS (HÍ)', 'Interactive CS (Volcano)', 'Shared Components', 'Build Checklist']
    }
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      color: 'white',
      fontFamily: "'Inter', -apple-system, sans-serif"
    }}>
      {/* Header */}
      <header style={{
        padding: '60px 24px 40px',
        textAlign: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div style={{
          display: 'inline-block',
          padding: '4px 14px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '100px',
          fontSize: '0.7rem',
          fontWeight: 600,
          textTransform: 'uppercase' as const,
          letterSpacing: '0.1em',
          marginBottom: '20px',
          color: 'rgba(255,255,255,0.5)'
        }}>
          jokula.com design audit
        </div>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          marginBottom: '12px'
        }}>
          Pattern Library
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: 'rgba(255,255,255,0.5)',
          maxWidth: '600px',
          margin: '0 auto',
          lineHeight: 1.6
        }}>
          Complete design system documentation from jokula.com — 
          native patterns, Wugweb reinterpretation, and case study templates
        </p>
      </header>

      {/* Cards */}
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '40px 24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '20px'
      }}>
        {files.map((file) => (
          <a
            key={file.id}
            href={file.url}
            style={{
              display: 'block',
              background: file.color === '#0a0a0a' ? 'rgba(255,255,255,0.04)' : file.color,
              border: `1px solid ${hovered === file.id ? file.accent : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '16px',
              padding: '28px',
              textDecoration: 'none',
              color: file.color === '#fafaf9' || file.color === '#f5f0eb' ? '#1a1a1a' : 'white',
              transition: 'all 0.3s',
              transform: hovered === file.id ? 'translateY(-4px)' : 'none',
              boxShadow: hovered === file.id ? `0 20px 40px ${file.accent}22` : 'none'
            }}
            onMouseEnter={() => setHovered(file.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={{
              display: 'inline-block',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: file.accent,
              marginBottom: '16px'
            }} />
            
            <h2 style={{
              fontSize: '1.3rem',
              fontWeight: 700,
              marginBottom: '4px',
              letterSpacing: '-0.02em'
            }}>
              {file.title}
            </h2>
            
            <p style={{
              fontSize: '0.8rem',
              opacity: 0.5,
              marginBottom: '16px',
              fontWeight: 500
            }}>
              {file.subtitle}
            </p>
            
            <p style={{
              fontSize: '0.85rem',
              lineHeight: 1.6,
              opacity: 0.7,
              marginBottom: '20px'
            }}>
              {file.description}
            </p>
            
            <div style={{
              display: 'flex',
              flexWrap: 'wrap' as const,
              gap: '6px',
              marginBottom: '16px'
            }}>
              {file.tags.map((tag) => (
                <span key={tag} style={{
                  padding: '3px 10px',
                  background: file.color === '#fafaf9' || file.color === '#f5f0eb' 
                    ? 'rgba(0,0,0,0.06)' 
                    : 'rgba(255,255,255,0.08)',
                  borderRadius: '100px',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.05em'
                }}>
                  {tag}
                </span>
              ))}
            </div>

            <div style={{
              fontSize: '0.72rem',
              opacity: 0.4,
              lineHeight: 1.8
            }}>
              {file.pages.map((page, i) => (
                <span key={page}>
                  {page}{i < file.pages.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </div>

            <div style={{
              marginTop: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: file.accent
            }}>
              Open document <span style={{ transition: 'transform 0.2s', transform: hovered === file.id ? 'translateX(4px)' : 'none' }}>→</span>
            </div>
          </a>
        ))}
      </div>

      {/* Footer info */}
      <footer style={{
        padding: '40px 24px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        marginTop: '20px'
      }}>
        <p style={{ fontSize: '0.8rem', opacity: 0.3, marginBottom: '8px' }}>
          Files are served from the /public directory
        </p>
        <p style={{ fontSize: '0.75rem', opacity: 0.2 }}>
          Audited pages: jokula.com · /projects · /projects/hi-website · /projects/volcano-express · /projects/a-bright-future-in-cleaning · /projects/walmart · /services · /articles · /articles/is-user-experience-a-matter-of-life-and-death · /contact
        </p>
      </footer>
    </div>
  )
}

export default App
