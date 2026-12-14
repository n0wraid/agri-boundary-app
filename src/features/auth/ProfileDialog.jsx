import { useState } from 'react'

export default function ProfileDialog({ user, onClose, onSave, onSignOut }) {
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim() || !email.trim()) {
      setError('Enter a name and email address.')
      return
    }
    onSave({ name: name.trim(), email: email.trim() })
    onClose()
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }} onKeyDown={(event) => { if (event.key === 'Escape') onClose() }}>
      <section className="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-title" tabIndex="-1">
        <div className="dialog-heading">
          <div><p className="eyebrow">Demo account</p><h2 id="profile-title">Your profile</h2></div>
          <button type="button" className="dialog-close" aria-label="Close profile" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="profile-field">Display name
            <input autoFocus required maxLength={60} value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="profile-field">Email
            <input required type="email" maxLength={120} value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="profile-field">Role
            <input value={user.role} readOnly />
          </label>
          {error && <p className="profile-error" role="alert">{error}</p>}
          <p className="profile-note">Changes last until you reload or close this page.</p>
          <div className="dialog-actions">
            <button type="button" className="secondary-button signout-button" onClick={onSignOut}>Sign out</button>
            <button type="submit" className="primary-button">Save profile</button>
          </div>
        </form>
      </section>
    </div>
  )
}
