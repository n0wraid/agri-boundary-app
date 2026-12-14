export default function SignIn({ onContinue }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand auth-brand">
          <span className="brand-mark">A</span>
          <span><strong>AgriScope</strong><small>Boundary Intelligence</small></span>
        </div>
        <p className="eyebrow">Frontend prototype</p>
        <h1>Welcome to AgriScope</h1>
        <p className="auth-description">Explore the field registry and boundary-verification demo using a sample analyst profile.</p>
        <div className="demo-profile">
          <span className="avatar">A</span>
          <div><strong>Agronomist</strong><small>analyst@agriscope.demo · Field Analyst</small></div>
        </div>
        <button className="primary-button auth-submit" onClick={onContinue}>Continue as demo analyst</button>
        <p className="auth-disclaimer">Demo access only. This prototype has no password login, account service, or real authentication.</p>
      </section>
    </main>
  )
}
