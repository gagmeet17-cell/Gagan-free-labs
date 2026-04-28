const FEATURES = [
  { icon: '⚡', name: 'Instant Downloads',   desc: 'Auth-gated downloads with SHA-256 verification and CDN delivery under 500ms.' },
  { icon: '🔒', name: 'Secure by Default',   desc: 'Every resource gated behind authentication. Role-based access for teams coming soon.' },
  { icon: '🚀', name: 'Always Up-to-date',   desc: 'Tools auto-versioned with semantic releases. Subscribe to changelogs per tool.' },
]

export default function Features() {
  return (
    <section className="section" style={{ paddingTop: '40px' }}>
      <div className="container">
        <div className="features-grid">
          {FEATURES.map(f => (
            <div className="feature-item" key={f.name}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-name">{f.name}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
