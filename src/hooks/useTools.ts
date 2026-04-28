import { useState, useEffect } from 'react'
import { supabase, isConfigured } from '../lib/supabase'
import type { Tool } from '../types'

const FALLBACK_TOOLS: Tool[] = [
  { id: 1, name: 'DevProxy CLI',   description: 'Intercept, inspect, and replay HTTP traffic in real-time. Essential for API debugging.',          category: 'web',     icon: '⚡', size: '2.4 MB', version: 'v3.1.2', locked: false, file_url: null, created_at: '' },
  { id: 2, name: 'PixelCraft Pro', description: 'Automated screenshot diffing and visual regression testing for web UI.',                           category: 'web',     icon: '🎨', size: '8.7 MB', version: 'v2.0.1', locked: false, file_url: null, created_at: '' },
  { id: 3, name: 'Nexus Desktop',  description: 'Unified developer environment with integrated terminal, notes, and Git UI.',                       category: 'desktop', icon: '🖥️', size: '45 MB',  version: 'v1.4.0', locked: true,  file_url: null, created_at: '' },
  { id: 4, name: 'FluxDB Viewer',  description: 'Cross-platform GUI for Postgres, MySQL, SQLite, and MongoDB databases.',                           category: 'desktop', icon: '🗄️', size: '32 MB',  version: 'v5.2.8', locked: false, file_url: null, created_at: '' },
  { id: 5, name: 'NativeKit iOS',  description: 'Boilerplate + component kit for React Native iOS apps with dark mode built-in.',                   category: 'mobile',  icon: '📱', size: '12 MB',  version: 'v0.9.5', locked: true,  file_url: null, created_at: '' },
  { id: 6, name: 'APIforge',       description: 'Visual REST/GraphQL API builder with mock server and code generation.',                            category: 'web',     icon: '🔧', size: '6.1 MB', version: 'v4.3.0', locked: false, file_url: null, created_at: '' },
  { id: 7, name: 'Orbit Android',  description: 'Material 3 design system starter for Android with Jetpack Compose.',                              category: 'mobile',  icon: '🤖', size: '18 MB',  version: 'v2.1.1', locked: false, file_url: null, created_at: '' },
  { id: 8, name: 'TerminalX',      description: 'GPU-accelerated terminal emulator with multiplexing, themes, and scripting.',                     category: 'desktop', icon: '🖤', size: '28 MB',  version: 'v6.0.0', locked: true,  file_url: null, created_at: '' },
  { id: 9, name: 'SchemaSync',     description: 'Database schema migration tool with visual diff and rollback support.',                            category: 'web',     icon: '🔄', size: '3.9 MB', version: 'v1.8.3', locked: false, file_url: null, created_at: '' },
]

export function useTools() {
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTools = async () => {
      if (!isConfigured) {
        setTools(FALLBACK_TOOLS)
        setLoading(false)
        return
      }
      try {
        const { data, error } = await supabase
          .from('tools')
          .select('*')
          .order('created_at', { ascending: true })
        if (error) throw error
        setTools(data ?? FALLBACK_TOOLS)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch tools')
        setTools(FALLBACK_TOOLS)
      } finally {
        setLoading(false)
      }
    }
    fetchTools()
  }, [])

  const trackDownload = async (userId: string, toolId: number) => {
    if (!isConfigured) return
    await supabase.from('downloads').insert({ user_id: userId, tool_id: toolId })
    // intentionally ignoring errors — tracking failure should not block downloads
  }

  return { tools, loading, error, trackDownload }
}
