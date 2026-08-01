import SectionWrapper from '../components/SectionWrapper'

export default function About() {
  return (
    <SectionWrapper id="about" style={{ background: 'var(--bg2)' }}>
      <div className="section">
        <p className="section-label">Who I Am</p>
        <h2 className="section-title">About <span>Me</span></h2>

        <div style={{ maxWidth: '720px' }}>
          <div className="accent-line" />
          <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 2, marginBottom: '20px' }}>
            I'm a Computer Science graduate from Gokaraju Rangaraju Institute of Engineering and
            Technology and currently a Programmer Analyst Trainee at Cognizant, where I develop
            enterprise applications using Pega PRPC, focusing on workflow automation, case
            management, and dynamic user interfaces.
          </p>
          <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 2, marginBottom: '20px' }}>
            Beyond work, I enjoy building full-stack applications, exploring artificial
            intelligence and machine learning, and continuously expanding my technical skills.
          </p>
          <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 2 }}>
            Outside of technology, I hold a Black Belt in Karate, which has strengthened my
            discipline and resilience, and I actively contribute to community service through
            volunteer initiatives with the Lions Club.
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
