import { useEffect, useState } from 'react'
import { getFields } from '../../services/mockApi'
import { useAppContext } from '../../hooks/useAppContext'
import { ErrorBlock, LoadingBlock, StatusBadge } from '../../components/Shared'

export default function Fields() {
  const { dispatch } = useAppContext()
  const [fields, setFields] = useState([])
  const [status, setStatus] = useState('loading')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  async function load() {
    setStatus('loading')
    try { setFields(await getFields()); setStatus('success') }
    catch (error) { setStatus(error.message) }
  }

  useEffect(() => {
    let active = true
    getFields()
      .then((result) => {
        if (active) { setFields(result); setStatus('success') }
      })
      .catch((error) => {
        if (active) setStatus(error.message)
      })
    return () => { active = false }
  }, [])
  const visible = fields.filter((field) => {
    const matchesQuery = `${field.name} ${field.owner} ${field.parcelId} ${field.crop}`.toLowerCase().includes(query.trim().toLowerCase())
    return matchesQuery && (statusFilter === 'All' || field.status === statusFilter)
  })

  function exportCsv() {
    const columns = ['id', 'name', 'owner', 'crop', 'area', 'confidence', 'status', 'parcelId', 'updated']
    const escape = (value) => `"${String(value).replaceAll('"', '""')}"`
    const csv = [columns.join(','), ...visible.map((field) => columns.map((column) => escape(field[column])).join(','))].join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'agriscope-fields.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  if (status === 'loading') return <LoadingBlock label="Loading field registry..." />
  if (status !== 'success') return <ErrorBlock message={status} onRetry={load} />

  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Registry</p><h1>Fields</h1></div>
        <button className="primary-button" onClick={exportCsv} disabled={visible.length === 0}>Export CSV</button>
      </div>
      <section className="panel fields-panel">
        <div className="toolbar">
          <label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search fields, owners, parcel IDs..." /></label>
          <label className="filter-label">Status
            <select className="filter-button" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status">
              <option>All</option><option>Verified</option><option>Review</option><option>Pending</option>
            </select>
          </label>
        </div>
        <div className="full-table">
          <div className="full-table-head"><span>Field</span><span>Owner</span><span>Crop</span><span>Area</span><span>Confidence</span><span>Status</span><span /></div>
          {visible.map((field) => (
            <button className="full-table-row" key={field.id} onClick={() => { dispatch({ type: 'SELECT_FIELD', payload: field.id }); dispatch({ type: 'SET_VIEW', payload: 'verification' }) }}>
              <span><b className="field-icon">▦</b><span><strong>{field.name}</strong><small>{field.parcelId}</small></span></span>
              <span>{field.owner}</span><span>{field.crop}</span><span>{field.area} ha</span>
              <span><b>{field.confidence}%</b></span><span><StatusBadge status={field.status} /></span><span>›</span>
            </button>
          ))}
          {visible.length === 0 && <div className="empty-state"><strong>No matching fields</strong><span>Try a different search or status filter.</span><button className="text-button" onClick={() => { setQuery(''); setStatusFilter('All') }}>Clear filters</button></div>}
        </div>
      </section>
    </div>
  )
}
