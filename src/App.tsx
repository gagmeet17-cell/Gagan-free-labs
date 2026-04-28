import { useState } from 'react'
import { useAuth } from './hooks/useAuth'
import { useTools } from './hooks/useTools'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Features from './components/Features'
import Footer from './components/Footer'
import Dashboard from './components/Dashboard'
import AuthModal from './components/AuthModal'

type View = 'home' | 'dashboard'

export default function App() {
  const { user, signIn, signUp, signOut } = useAuth()
  const { tools, loading: toolsLoading, trackDownload } = useTools()

  const [view, setView] = useState<View>('home')
  const [showAuth, setShowAuth] = useState(false)
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login')
  const [menuOpen, setMenuOpen] = useState(false)

  const openAuth = (tab: 'login' | 'signup' = 'login') => { setAuthTab(tab); setShowAuth(true) }
  const handleLogin = () => { setShowAuth(false); setView('dashboard') }
  const handleSignOut = async () => { await signOut(); setView('home') }

  return (
    <>
      <Navbar
        user={user}
        view={view}
        menuOpen={menuOpen}
        onViewChange={setView}
        onMenuToggle={() => setMenuOpen(o => !o)}
        onMenuClose={() => setMenuOpen(false)}
        onOpenAuth={openAuth}
        onSignOut={handleSignOut}
      />

      {view === 'home' && (
        <>
          <Hero onGetStarted={() => openAuth('signup')} onDemo={() => setView('dashboard')} />
          <Marquee />
          <Features />
          <section style={{ padding: '80px 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(0,229,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--cyan)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '20px' }}>Ready to ship?</div>
              <h2 style={{ fontSize: 'clamp(36px,5vw,60px)', fontWeight: '700', letterSpacing: '-0.03em', marginBottom: '20px', lineHeight: '1.1' }}>
                Everything you need.<br /><span style={{ color: 'var(--cyan)' }}>Nothing you don't.</span>
              </h2>
              <p style={{ fontSize: '17px', color: 'var(--text2)', margin: '0 auto 40px', maxWidth: '420px' }}>
                Access 94 tools, apps, and resources — free forever, no credit card.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button className="btn btn-primary btn-lg" onClick={() => openAuth('signup')}>Start Building Free</button>
                <button className="btn btn-secondary btn-lg" onClick={() => setView('dashboard')}>Browse Tools</button>
              </div>
            </div>
          </section>
          <Footer />
        </>
      )}

      {view === 'dashboard' && (
        <>
          <Dashboard
            tools={tools}
            loading={toolsLoading}
            isLoggedIn={!!user}
            user={user?.email ?? null}
            userId={user?.id ?? null}
            onNeedAuth={() => openAuth('login')}
            onTrackDownload={trackDownload}
          />
          <Footer />
        </>
      )}

      {showAuth && (
        <AuthModal
          defaultTab={authTab}
          onClose={() => setShowAuth(false)}
          onLogin={handleLogin}
          signIn={signIn}
          signUp={signUp}
        />
      )}
    </>
  )
}
