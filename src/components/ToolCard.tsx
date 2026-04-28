import type { Tool } from '../types'
import DownloadBtn from './DownloadBtn'

const CAT_LABEL: Record<string, string> = { web: 'Web', desktop: 'Desktop', mobile: 'Mobile' }
const ICON_BG: Record<string, React.CSSProperties> = {
  web:     { background: 'rgba(0,229,255,0.1)',   border: '1px solid rgba(0,229,255,0.2)' },
  desktop: { background: 'rgba(168,85,247,0.1)',  border: '1px solid rgba(168,85,247,0.2)' },
  mobile:  { background: 'rgba(0,255,179,0.1)',   border: '1px solid rgba(0,255,179,0.2)' },
}

interface Props {
  tool: Tool
  isLoggedIn: boolean
  onNeedAuth: () => void
  onDownload: (tool: Tool) => void
}

export default function ToolCard({ tool, isLoggedIn, onNeedAuth, onDownload }: Props) {
  const badgeCls = `badge-${tool.category}`
  return (
    <div className="tool-card">
      <div className="tool-icon" style={ICON_BG[tool.category]}>{tool.icon}</div>
      <div className={`tool-cat-badge ${badgeCls}`}>{CAT_LABEL[tool.category]}</div>
      <div className="tool-name">{tool.name}</div>
      <div className="tool-desc">{tool.description}</div>
      <div className="tool-meta">
        <div>
          <div className="tool-size">{tool.size}</div>
          <div className="tool-version">{tool.version}</div>
        </div>
        {tool.locked && !isLoggedIn
          ? <div className="lock-overlay"><span>🔒</span> Pro only</div>
          : <DownloadBtn tool={tool} isLoggedIn={isLoggedIn} onNeedAuth={onNeedAuth} onDownload={onDownload} />}
      </div>
    </div>
  )
}
