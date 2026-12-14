import { useEffect, useState } from 'react'
import { getFields, getVerifications } from '../../services/mockApi'
import { useAppContext } from '../../hooks/useAppContext'
import { ErrorBlock, LoadingBlock, StatusBadge } from '../../components/Shared'

export default function Dashboard() {
  const { dispatch } = useAppContext()
  const [data, setData] = useState({ fields: [], verifications: [], status: 'loading', error: '' })

  async function load() {
    setData((current) => ({ ...current, status: 'loading', error: '' }))
    try {
      const [fields, verifications] = await Promise.all([getFields(), getVerifications()])
      setData({ fields, verifications, status: 'success', error: '' })
    } catch (error) {
      setData((current) => ({ ...current, status: 'error', error: error.message }))
    }
  }

  useEffect(() => {
    let active = true
    Promise.all([getFields(), getVerifications()])
      .then(([fields, verifications]) => {
        if (active) setData({ fields, verifications, status: 'success', error: '' })
      })
      .catch((error) => {
        if (active) setData((current) => ({ ...current, status: 'error', error: error.message }))
      })
    return () => { active = false }
  }, [])

  const totalArea = data.fields.reduce((sum, field) => sum + field.area, 0)
  const verified = data.fields.filter((field) => field.status === 'Verified').length

  if (data.status === 'loading') return <LoadingBlock label="Loading dashboard..." />
  if (data.status === 'error') return <ErrorBlock message={data.error} onRetry={load} />

  return (
    <div className="page dashboard-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Field Boundary Monitor</h1>
        </div>
        <button className="primary-button" onClick={() => dispatch({ type: 'SET_VIEW', payload: 'verification' })}>Run verification</button>
      </div>

      <div className="metric-grid">
        <article className="metric-card"><span>Sample fields</span><strong>{data.fields.length}</strong><small>Records in this demo</small></article>
        <article className="metric-card"><span>Sample area</span><strong>{totalArea.toFixed(1)} <em>ha</em></strong><small>Sum of listed field areas</small></article>
        <article className="metric-card"><span>Marked verified</span><strong>{verified}</strong><small>{Math.round((verified / data.fields.length) * 100)}% of sample records</small></article>
        <article className="metric-card alert-card"><span>Sample alerts</span><strong>{data.verifications.length}</strong><small>For review in this demo</small></article>
      </div>

      <div className="dashboard-grid">
        <section className="panel field-summary">
          <div className="panel-heading"><div><p className="eyebrow">Recent activity</p><h2>Fields</h2></div><button className="text-button" onClick={() => dispatch({ type: 'SET_VIEW', payload: 'fields' })}>View all →</button></div>
          <div className="field-table">
            <div className="table-row table-head"><span>Field</span><span>Area</span><span>Confidence</span><span>Status</span></div>
            {data.fields.slice(0, 4).map((field) => (
              <button className="table-row" key={field.id} onClick={() => { dispatch({ type: 'SELECT_FIELD', payload: field.id }); dispatch({ type: 'SET_VIEW', payload: 'verification' }) }}>
                <span><strong>{field.name}</strong><small>{field.parcelId}</small></span>
                <span>{field.area} ha</span>
                <span><b>{field.confidence}%</b><i className="confidence-track"><i style={{ width: `${field.confidence}%` }} /></i></span>
                <span><StatusBadge status={field.status} /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="panel activity-panel">
          <div className="panel-heading"><div><p className="eyebrow">Exceptions</p><h2>Verification alerts</h2></div></div>
          <div className="activity-list">
            {data.verifications.map((item) => (
              <button key={item.id} className="activity-item" onClick={() => { dispatch({ type: 'SELECT_FIELD', payload: item.fieldId }); dispatch({ type: 'SET_VIEW', payload: 'verification' }) }}>
                <span className={`severity-dot ${item.severity}`} />
                <span><strong>{item.type}</strong><small>{item.fieldId} · {item.time}</small></span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
