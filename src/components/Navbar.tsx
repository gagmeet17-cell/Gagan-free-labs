import type { User } from '@supabase/supabase-js'

type View = 'home' | 'dashboard'

interface Props {
  user: User | null
  view: View
  menuOpen: boolean
  onViewChange: (v: View) => void
  onMenuToggle: () => void
  onMenuClose: () => void
  onOpenAuth: (tab: 'login' | 'signup') => void
  onSignOut: () => void
}

export default function Navbar({ user, view, menuOpen, onViewChange, onMenuToggle, onMenuClose, onOpenAuth, onSignOut }: Props) {
  const nav = (v: View) => { onViewChange(v); onMenuClose() }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo" onClick={() => onViewChange('home')}>
          <div className="logo-dot" />gagan.free.labs
        </div>
        <div className="navbar-links">
          <a className={view === 'home' ? 'nav-active' : ''} onClick={() => onViewChange('home')}>Home</a>
          <a className={view === 'dashboard' ? 'nav-active' : ''} onClick={() => onViewChange('dashboard')}>Tools</a>
          <a>Docs</a>
          <a>GitHub</a>
        </div>
        <div className="navbar-right">
          {user ? (
            <>
              <div className="user-pill">
                <div className="user-avatar">{user.email![0].toUpperCase()}</div>
                <span style={{ fontSize: '12px' }}>{user.email!.split('@')[0]}</span>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={onSignOut}>Sign Out</button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost btn-sm" onClick={() => onOpenAuth('login')}>Sign In</button>
              <button className="btn btn-primary btn-sm" onClick={() => onOpenAuth('signup')}>Get Started</button>
            </>
          )}
          <button className="hamburger" onClick={onMenuToggle} aria-label="Menu">
            <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a onClick={() => nav('home')}>Home</a>
        <a onClick={() => nav('dashboard')}>Tools</a>
        <a>Docs</a>
        <a>GitHub</a>
        <div className="mobile-menu-ctas">
          {user ? (
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => { onSignOut(); onMenuClose() }}>Sign Out</button>
          ) : (
            <>
              <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => { onOpenAuth('login'); onMenuClose() }}>Sign In</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { onOpenAuth('signup'); onMenuClose() }}>Get Started</button>
            </>
          )}
        </div>
      </div>
    </>
  )
}
