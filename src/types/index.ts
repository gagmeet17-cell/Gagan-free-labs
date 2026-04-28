export interface Tool {
  id: number
  name: string
  description: string
  file_url: string | null
  category: 'web' | 'desktop' | 'mobile'
  icon: string
  size: string
  version: string
  locked: boolean
  created_at: string
}
