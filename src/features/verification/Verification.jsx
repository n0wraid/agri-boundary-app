import { useEffect, useState } from 'react'
import { fields, getVerifications } from '../../services/mockApi'
import { useAppContext } from '../../hooks/useAppContext'
import { ErrorBlock, LoadingBlock, StatusBadge } from '../../components/Shared'

export default function Verification() {
  const { state, dispatch } = useAppContext()
  const [issues, setIssues] = useState([])
  const [status, setStatus] = useState('loading')
  const [isRunning, setIsRunning] = useState(false)
  const selected = fields.find((field) => field.id === state.selectedFieldId) || fields[0]

  async function load() {
    setStatus('loading')
    try { setIssues(await getVerifications()); setStatus('success') }
    catch (error) { setStatus(error.message) }
  }

  useEffect(() => {
    let active = true
    getVerifications()
      .then((result) => {
        if (active) { setIssues(result); setStatus('success') }
      })
      .catch((error) => {
        if (active) setStatus(error.message)
      })
    return () => { active = false }
  }, [])

  function runVerification() {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      dispatch({ type: 'ADD_TOAST', payload: { id: Date.now(), message: `Demo check complete for ${selected.name}; no imagery was processed.` } })
    }, 900)
  }

  if (status === 'loading') return <LoadingBlock label="Loading verification workspace..." />
  if (status !== 'success') return <ErrorBlock message={status} onRetry={load} />

  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Remote sensing analysis</p><h1>Boundary verification</h1></div>
        <button className="primary-button" onClick={runVerification} disabled={isRunning}>{isRunning ? 'Running demo...' : 'Run demo check'}</button>
      </div>
      <div className="verification-layout">
        <section className="map-panel">
          <div className="map-toolbar"><span>Illustrative parcel overlay</span><span>Not satellite imagery</span></div>
          <div className="field-map" role="img" aria-label="Illustrative, synthetic adjacent agricultural field boundaries">
            <div className="field-shape shape-a" />
            <div className="field-shape shape-b" />
            <div className="field-shape shape-c" />
            <div className="field-shape shape-d" />
            <div className="boundary-line line-a" />
            <div className="boundary-line line-b" />
            <div className="map-marker marker-a">A</div>
            <div className="map-marker marker-b">B</div>
            <div className="map-scale">500 m</div>
            <div className="map-legend"><span><i className="legend-verified" />Verified</span><span><i className="legend-review" />Review</span></div>
          </div>
        </section>

        <aside className="panel verification-details">
          <p className="eyebrow">Selected field</p>
          <h2>{selected.name}</h2>
          <StatusBadge status={selected.status} />
          <div className="detail-grid">
            <div><span>Parcel ID</span><strong>{selected.parcelId}</strong></div>
            <div><span>Area</span><strong>{selected.area} ha</strong></div>
            <div><span>Confidence</span><strong>{selected.confidence}%</strong></div>
            <div><span>Source</span><strong>Sentinel-2</strong></div>
          </div>
          <div className="issue-heading"><h3>Sample alerts for this field</h3><span>{issues.filter((issue) => issue.fieldId === selected.id).length}</span></div>
          <div className="issue-list">
            {issues.filter((issue) => issue.fieldId === selected.id).length ? issues.filter((issue) => issue.fieldId === selected.id).map((issue) => (
              <article className="issue-card" key={issue.id}><span className={`severity-dot ${issue.severity}`} /><div><strong>{issue.type}</strong><p>{issue.detail}</p></div></article>
            )) : <article className="issue-card"><span className="severity-dot low" /><div><strong>No sample alerts</strong><p>This only means no demo alert is listed for this field. No boundary analysis has run.</p></div></article>}
          </div>
        </aside>
      </div>
    </div>
  )
}
