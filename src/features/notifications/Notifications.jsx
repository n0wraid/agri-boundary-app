import { verifications } from '../../services/mockApi'
import { useAppContext } from '../../hooks/useAppContext'

export default function Notifications() {
  const { state, dispatch } = useAppContext()
  if (!state.notificationsOpen) return null
  return (
    <>
      <button className="notification-backdrop" aria-label="Close notifications" onClick={() => dispatch({ type: 'TOGGLE_NOTIFICATIONS' })} />
      <aside className="notification-drawer">
        <div className="drawer-heading"><div><h2>Notifications</h2><small>Sample alerts</small></div><button aria-label="Close" onClick={() => dispatch({ type: 'TOGGLE_NOTIFICATIONS' })}>×</button></div>
        {verifications.map((item) => (
          <button className="drawer-item" key={item.id} onClick={() => { dispatch({ type: 'SELECT_FIELD', payload: item.fieldId }); dispatch({ type: 'SET_VIEW', payload: 'verification' }); dispatch({ type: 'TOGGLE_NOTIFICATIONS' }) }}>
            <span className={`severity-dot ${item.severity}`} /><div><strong>{item.type}</strong><p>{item.detail}</p><small>{item.time}</small></div>
          </button>
        ))}
      </aside>
    </>
  )
}
