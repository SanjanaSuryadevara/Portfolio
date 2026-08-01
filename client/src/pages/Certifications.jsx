import SectionWrapper from '../components/SectionWrapper'
import CertCard from '../components/CertCard'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" style={{ background: 'var(--bg2)' }}>
      <div className="section">
        <p className="section-label">Verified & On Record</p>
        <h2 className="section-title">My <span>Certifications</span></h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
        }}>
          {certifications.map((item, i) => (
            <CertCard key={i} item={item} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
