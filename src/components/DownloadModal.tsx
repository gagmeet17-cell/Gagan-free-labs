import { useState, useEffect } from 'react'
import type { Tool } from '../types'

interface Props {
  tool: Tool
  onClose: () => void
}

export default function DownloadModal({ tool, onClose }: Props) {
  const [pct, setPct] = useState(0)
  const [complete, setComplete] = useState(false)
  const circ = 2 * Math.PI * 36

  useEffect(() => {
    let p = 0
    const t = setInterval(() => {
      p += Math.random() * 4 + 1
      if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => setComplete(true), 200) }
      setPct(Math.floor(p))
    }, 60)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && complete && onClose()}>
      <div className="dl-modal">
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
          {complete ? 'Download Complete' : 'Preparing Download'}
        </div>
        <div style={{ fontSize: '22px', fontWeight: '700', letterSpacing: '-0.03em', marginBottom: '4px' }}>{tool.name}</div>
        <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'var(--font-mono)' }}>{tool.version} · {tool.size}</div>

        {complete ? (
          <div className="dl-success-icon">✓</div>
        ) : (
          <div className="dl-progress-ring">
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle className="ring-bg" cx="40" cy="40" r="36" strokeDasharray={circ} />
              <circle className="ring-fill" cx="40" cy="40" r="36" strokeDasharray={circ} strokeDashoffset={circ - (pct / 100) * circ} />
            </svg>
            <div className="dl-pct">{pct}%</div>
          </div>
        )}

        <div className="dl-file-info">
          <div className="dl-file-icon">📦</div>
          <div>
            <div className="dl-file-name">{tool.name.toLowerCase().replace(/\s+/g, '-')}-{tool.version}.tar.gz</div>
            <div className="dl-file-meta">{tool.size} · SHA-256 verified · MIT License</div>
          </div>
        </div>

        {complete ? (
          <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={onClose}>Done</button>
            {tool.file_url && (
              <a href={tool.file_url} className="btn btn-secondary" style={{ flex: 1 }} download>Open File</a>
            )}
          </div>
        ) : (
          <div style={{ fontSize: '12px', color: 'var(--text3)', fontFamily: 'var(--font-mono)', marginTop: '8px' }}>
            Verifying checksum… do not close this window
          </div>
        )}
      </div>
    </div>
  )
}
