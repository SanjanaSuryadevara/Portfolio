import { useEffect, useState } from 'react'
import profilePhoto from "../assets/Photo1.jpg";
const titles = ['Programmer Analyst Trainee', 'CS Graduate @ GRIET', 'Full-Stack Developer']

export default function Home() {
  const [titleIdx, setTitleIdx] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setTitleIdx(i => (i + 1) % titles.length)
        setFade(true)
      }, 400)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      background: 'var(--bg)',
      position: 'relative',
    }}>
      <div style={{
        maxWidth: 'var(--max-w)',
        margin: '0 auto',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '320px 1fr',
        gap: '80px',
        alignItems: 'center',
        paddingTop: '64px',
      }} className="hero-grid">

        {/* LEFT — Initials avatar card */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: '280px',
            height: '340px',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: 'linear-gradient(135deg, rgba(232,197,71,0.14), var(--bg3) 65%)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.4)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: 'var(--font-head)',
              fontSize: '96px',
              color: 'var(--accent)',
              opacity: 0.9,
            }}><img
  src={profilePhoto}
  alt="Sanjana Suryadevara"
  style={{
    width: "200%",
    height: "200%",
    objectFit: "cover",
    borderRadius: "24px",
  }}
/></span>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div>
          <p style={{
            fontSize: '11px', fontWeight: 500,
            letterSpacing: '0.22em', color: 'var(--accent)',
            textTransform: 'uppercase', marginBottom: '16px',
          }}>
            Portfolio
          </p>

          <h1 style={{
            fontFamily: 'var(--font-head)',
            fontSize: 'clamp(2.6rem, 5vw, 4rem)',
            color: 'var(--text)', marginBottom: '12px', lineHeight: 1.02,
          }}>
            Sanjana<br />Suryadevara
          </h1>

          <p style={{
            fontSize: '16px', color: 'var(--accent)', fontWeight: 500,
            marginBottom: '20px', minHeight: '24px',
            opacity: fade ? 1 : 0, transition: 'opacity 0.4s ease',
          }}>
            {titles[titleIdx]}
          </p>

          <p style={{
            fontSize: '15px', color: 'var(--muted)',
            lineHeight: 1.9, marginBottom: '32px', maxWidth: '460px',
          }}>
            Software Engineer passionate about building reliable, user-focused applications.
            Experience spans enterprise workflow automation, full-stack web development,
            and AI-driven projects that solve real-world problems.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
            <button onClick={() => scrollTo('#projects')} className="btn btn-primary">
              Explore My Work →
            </button>
            <button onClick={() => scrollTo('#contact')} className="btn btn-outline">
              Get In Touch
            </button>
          </div>

          <div style={{
            display: 'flex', gap: '40px',
            paddingTop: '32px',
            borderTop: '1px solid var(--border)',
            marginBottom: '32px',
            flexWrap: 'wrap',
          }}>
            {[
              { value: '5+',    label: 'Projects'       },
              { value: '6',     label: 'Certifications' },
              { value: '8.23',  label: 'CGPA'           },
            ].map((s) => (
              <div key={s.label}>
                <p style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: '28px', color: 'var(--text)',
                  marginBottom: '4px', lineHeight: 1,
                }}>{s.value}</p>
                <p style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '0.04em' }}>{s.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '60px', left: '50%',
        transform: 'translateX(-50%)',
        fontSize: '11px', letterSpacing: '0.16em',
        color: 'var(--muted)', textTransform: 'uppercase',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        animation: 'bounce 2s ease-in-out infinite',
        cursor: 'pointer',
      }} onClick={() => scrollTo('#about')}>
        Scroll to explore
        <span style={{ fontSize: '16px' }}>↓</span>
      </div>

      <style>{`
        @keyframes bounce {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50%      { transform: translateX(-50%) translateY(6px); }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center;
            padding-top: 100px !important;
          }
          .hero-grid > div:first-child {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  )
}
