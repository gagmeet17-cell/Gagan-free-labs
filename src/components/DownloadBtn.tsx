import { useState } from 'react'
import type { Tool } from '../types'

interface Props {
  tool: Tool
  isLoggedIn: boolean
  onNeedAuth: () => void
  onDownload: (tool: Tool) => void
}

export default function DownloadBtn({ tool, isLoggedIn, onNeedAuth, onDownload }: Props) {
  const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle')

  const handle = () => {
    if (!isLoggedIn) { onNeedAuth(); return }
    if (state !== 'idle') return
    setState('loading')
    onDownload(tool)
    let pct = 0
    const t = setInterval(() => {
      pct++
      if (pct >= 100) { clearInterval(t); setState('success'); setTimeout(() => setState('idle'), 3000) }
    }, 25)
  }

  if (state === 'loading') return (
    <button className="dl-btn dl-btn-loading">
      <svg className="spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="2" strokeDasharray="20" strokeDashoffset="8" />
      </svg>
      Downloading…
    </button>
  )

  if (state === 'success') return (
    <button className="dl-btn dl-btn-success"><span>✓</span> Downloaded</button>
  )

  return (
    <button className="dl-btn dl-btn-idle" onClick={handle}>
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
        <path d="M6.5 1v7M3.5 5.5l3 3 3-3M1.5 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Download
    </button>
  )
}
