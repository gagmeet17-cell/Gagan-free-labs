import ParticleCanvas from './ParticleCanvas'

interface Props {
  onGetStarted: () => void
  onDemo: () => void
}

export default function Hero({ onGetStarted, onDemo }: Props) {
  return (
    <div className="hero">
      <video className="hero-video" src="/hero-bg.mp4" autoPlay muted loop playsInline />
      <div className="hero-grid" />
      <ParticleCanvas />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-badge"><div className="hero-badge-dot" />Open Platform · v2.0 Now Live</div>
        <h1 className="hero-title">Gagan<br /><span className="accent">Free</span> Labs</h1>
        <p className="hero-subtitle">Build. Explore. Download instantly.<br />The developer platform for tools that actually ship.</p>
        <div className="hero-ctas">
          <div className="hero-glass">
            <button className="btn btn-primary btn-lg" onClick={onGetStarted}>Get Started Free</button>
            <button className="btn btn-secondary btn-lg" onClick={onDemo}>▶ Watch Demo</button>
          </div>
        </div>
      </div>
      <div className="hero-stats">
        {([['2.4K+', 'Downloads'], ['94', 'Tools'], ['100%', 'Free']] as const).map(([n, l]) => (
          <div className="hero-stat" key={l}>
            <div className="hero-stat-num">
              {n.replace(/[+%]/g, '')}<span>{n.includes('+') ? '+' : n.includes('%') ? '%' : ''}</span>
            </div>
            <div className="hero-stat-label">{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
