import { useState } from 'react'
import { useAppContext } from './hooks/useAppContext'
import Dashboard from './features/dashboard/Dashboard'
import Fields from './features/fields/Fields'
import Verification from './features/verification/Verification'
import Notifications from './features/notifications/Notifications'
import SignIn from './features/auth/SignIn'
import ProfileDialog from './features/auth/ProfileDialog'
import { Toasts } from './components/Shared'
import './App.css'

function App() {
  const { state, dispatch } = useAppContext()
  const [profileOpen, setProfileOpen] = useState(false)
  const views = {
    dashboard: <Dashboard />,
    fields: <Fields />,
    verification: <Verification />,
  }

  if (!state.user) {
    return (
      <SignIn onContinue={() => dispatch({
        type: 'SIGN_IN',
        payload: { name: 'Agronomist', email: 'analyst@agriscope.demo', role: 'Field Analyst' },
      })} />
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">A</span><span><strong>AgriScope</strong><small>Boundary Intelligence</small></span></div>
        <nav className="main-nav" aria-label="Main navigation">
          <button aria-current={state.activeView === 'dashboard' ? 'page' : undefined} className={state.activeView === 'dashboard' ? 'active' : ''} onClick={() => dispatch({ type: 'SET_VIEW', payload: 'dashboard' })}><span aria-hidden="true">▤</span>Dashboard</button>
          <button aria-current={state.activeView === 'fields' ? 'page' : undefined} className={state.activeView === 'fields' ? 'active' : ''} onClick={() => dispatch({ type: 'SET_VIEW', payload: 'fields' })}><span aria-hidden="true">▦</span>Fields</button>
          <button aria-current={state.activeView === 'verification' ? 'page' : undefined} className={state.activeView === 'verification' ? 'active' : ''} onClick={() => dispatch({ type: 'SET_VIEW', payload: 'verification' })}><span aria-hidden="true">⌖</span>Verification</button>
          <button className="nav-disabled" disabled title="Not included in this prototype"><span aria-hidden="true">⚙</span>Settings</button>
        </nav>
        <div className="sidebar-footer">
          <span className="connection-dot" />
          <div><strong>Demo workspace</strong><small>Sample records · Offline</small></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><b>/</b><strong>{state.activeView}</strong></div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Notifications" onClick={() => dispatch({ type: 'TOGGLE_NOTIFICATIONS' })}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg><span className="notification-count">3</span></button>
            <button className="profile profile-button" onClick={() => setProfileOpen(true)} aria-label="Open profile settings">
              <span className="avatar">{state.user.name[0].toUpperCase()}</span>
              <span><strong>{state.user.name}</strong><small>{state.user.role}</small></span>
              <span className="profile-chevron" aria-hidden="true">⌄</span>
            </button>
          </div>
        </header>
        <div className="prototype-notice"><span>Prototype</span> Sample records only. No live satellite imagery or boundary analysis is connected.</div>
        <div className="content-area">{views[state.activeView] || views.dashboard}</div>
      </main>
      <Notifications />
      <Toasts />
      {profileOpen && (
        <ProfileDialog
          user={state.user}
          onClose={() => setProfileOpen(false)}
          onSave={(profile) => dispatch({ type: 'UPDATE_PROFILE', payload: profile })}
          onSignOut={() => { setProfileOpen(false); dispatch({ type: 'SIGN_OUT' }) }}
        />
      )}
    </div>
  )
}

export default App
