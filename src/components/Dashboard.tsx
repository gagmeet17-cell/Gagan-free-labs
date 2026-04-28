import { useState } from 'react'
import type { Tool } from '../types'
import ToolCard from './ToolCard'
import DownloadModal from './DownloadModal'

const CAT_LABELS: Record<string, string> = {
  all: 'All Tools', web: 'Web Tools', desktop: 'Desktop Apps', mobile: 'Mobile Apps',
}

interface Props {
  tools: Tool[]
  loading: boolean
  isLoggedIn: boolean
  user: string | null
  userId: string | null
  onNeedAuth: () => void
  onTrackDownload: (userId: string, toolId: number) => Promise<void>
}

export default function Dashboard({ tools, loading, isLoggedIn, user, userId, onNeedAuth, onTrackDownload }: Props) {
  const [cat, setCat] = useState('all')
  const [dlTool, setDlTool] = useState<Tool | null>(null)
  const [toast, setToast] = useState<{ msg: string; icon: string } | null>(null)

  const filtered = cat === 'all' ? tools : tools.filter(t => t.category === cat)

  const showToast = (msg: string, icon: string) => {
    setToast({ msg, icon })
    setTimeout(() => setToast(null), 3000)
  }

  const handleDownload = (tool: Tool) => {
    if (tool.locked) { showToast(`${tool.name} requires a Pro account.`, '🔒'); return }
    if (userId) onTrackDownload(userId, tool.id)
    setDlTool(tool)
  }

  return (
    <div className="dashboard" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <div className="dash-header">
          <div className="dash-header-inner">
            <div>
              <div className="dash-title">
                {isLoggedIn ? `Welcome back${user ? ', ' + user.split('@')[0] : ''}` : 'Developer Tools'}
              </div>
              <div className="dash-sub">
                {isLoggedIn
                  ? 'Download your tools below — new drops every week.'
                  : 'Sign in to unlock downloads and access premium tools.'}
              </div>
            </div>
            {isLoggedIn ? (
              <div className="user-pill">
                <div className="user-avatar">{(user || 'D')[0].toUpperCase()}</div>
                <span>{user || 'developer'}</span>
              </div>
            ) : (
              <button className="btn btn-primary" onClick={onNeedAuth}>Sign in to Download</button>
            )}
          </div>
        </div>

        <div className="cat-bar">
          {Object.entries(CAT_LABELS).map(([k, v]) => (
            <button key={k} className={`cat-btn ${cat === k ? 'active' : ''}`} onClick={() => setCat(k)}>{v}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
            Loading tools…
          </div>
        ) : (
          <div className="tools-grid">
            {filtered.map(tool => (
              <ToolCard key={tool.id} tool={tool} isLoggedIn={isLoggedIn} onNeedAuth={onNeedAuth} onDownload={handleDownload} />
            ))}
          </div>
        )}

        <div style={{ height: '80px' }} />
      </div>

      {dlTool && (
        <DownloadModal
          tool={dlTool}
          onClose={() => {
            const t = dlTool
            setDlTool(null)
            showToast(`${t.name} downloaded successfully!`, '✓')
          }}
        />
      )}

      {toast && (
        <div className="toast">
          <span style={{ fontSize: '18px' }}>{toast.icon}</span>
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  )
}
