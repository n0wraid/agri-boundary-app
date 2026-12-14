import { useAppContext } from '../hooks/useAppContext'

export function StatusBadge({ status }) {
  const normalized = status.toLowerCase()
  return <span className={`status-badge ${normalized}`}><span />{status}</span>
}

export function LoadingBlock({ label = 'Loading data...' }) {
  return (
    <div className="loading-block" role="status">
      <span className="spinner" />
      <span>{label}</span>
    </div>
  )
}

export function ErrorBlock({ message, onRetry }) {
  return (
    <div className="error-block" role="alert">
      <strong>Unable to load data</strong>
      <span>{message}</span>
      {onRetry && <button className="secondary-button" onClick={onRetry}>Try again</button>}
    </div>
  )
}

export function Toasts() {
  const { state, dispatch } = useAppContext()
  return (
    <div className="toast-stack" aria-live="polite">
      {state.toasts.map((toast) => (
        <div className="toast" key={toast.id}>
          <span className="toast-check">✓</span>
          <span>{toast.message}</span>
          <button aria-label="Dismiss" onClick={() => dispatch({ type: 'DISMISS_TOAST', payload: toast.id })}>×</button>
        </div>
      ))}
    </div>
  )
}
