import { useState } from 'react'
import type { AuthResponse } from '@supabase/supabase-js'

interface Props {
  defaultTab?: 'login' | 'signup'
  onClose: () => void
  onLogin: () => void
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<AuthResponse['data']>
}

export default function AuthModal({ defaultTab = 'login', onClose, onLogin, signIn, signUp }: Props) {
  const [tab, setTab] = useState<'login' | 'signup'>(defaultTab)
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [emailSent, setEmailSent] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      if (tab === 'signup') {
        const data = await signUp(email, pass)
        if (!data.session) {
          setEmailSent(true)
          setLoading(false)
          return
        }
      } else {
        await signIn(email, pass)
      }
      onLogin()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  if (emailSent) return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ textAlign: 'center' }}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div style={{ fontSize: '40px', marginBottom: '20px' }}>📧</div>
        <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>Check your email</div>
        <div style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: '1.6' }}>
          We sent a confirmation link to <strong style={{ color: 'var(--text)' }}>{email}</strong>.<br />
          Click it to activate your account.
        </div>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: '28px' }} onClick={onClose}>Got it</button>
      </div>
    </div>
  )

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-logo"><div className="logo-dot" /><span>Gagan Free Labs</span></div>
        <div className="tab-row">
          <button className={`tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setError(null); }}>Sign In</button>
          <button className={`tab ${tab === 'signup' ? 'active' : ''}`} onClick={() => { setTab('signup'); setError(null); }}>Create Account</button>
        </div>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="dev@yourcompany.io" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder={tab === 'signup' ? 'At least 8 characters' : '••••••••'} value={pass} onChange={e => setPass(e.target.value)} required />
          </div>
          <button className="form-submit" type="submit" disabled={loading}>
            {loading ? 'Authenticating…' : tab === 'login' ? 'Sign In →' : 'Create Account →'}
          </button>
        </form>
        <div className="form-hint">
          {tab === 'login'
            ? <a onClick={() => { setTab('signup'); setError(null); }}>New here? Create an account</a>
            : <a onClick={() => { setTab('login'); setError(null); }}>Already have an account?</a>}
        </div>
      </div>
    </div>
  )
}
