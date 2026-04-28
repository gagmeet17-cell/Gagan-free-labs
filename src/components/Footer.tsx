const COLUMNS = [
  { title: 'Platform',    links: ['Tools', 'Dashboard', 'Downloads', 'Changelog'] },
  { title: 'Developers', links: ['Documentation', 'API Reference', 'GitHub', 'Status'] },
  { title: 'Company',    links: ['About', 'Blog', 'Contact', 'Terms', 'Privacy'] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-logo"><div className="logo-dot" />Gagan Free Labs</div>
            <div className="footer-brand-desc">A developer platform for distributing tools, apps, and resources. Built for builders, by builders.</div>
            <div className="status-badge" style={{ display: 'inline-flex' }}>
              <div className="status-dot" />All Systems Operational
            </div>
          </div>
          {COLUMNS.map(col => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <ul className="footer-links">
                {col.links.map(l => <li key={l}><a>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2026 Gagan Free Labs. Built with ♥ for the open web.</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--cyan)' }}>★</span> MIT Licensed
            <span style={{ color: 'var(--violet)', marginLeft: '8px' }}>★</span> Open Source
          </div>
        </div>
      </div>
    </footer>
  )
}
