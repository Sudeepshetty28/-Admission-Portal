import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import DataTable from '../components/DataTable.jsx'
import SearchBar from '../components/SearchBar.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import Modal from '../components/Modal.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { COURSES, STATUSES } from '../data/mockData.js'
import { formatDate, score } from '../utils/helpers.js'

export default function ApplicationListing() {
  const { applications, deleteApplication, toast } = useApp()
  const [params, setParams] = useSearchParams()
  const [target, setTarget] = useState(null)
  const [q, course, status, from, to] = ['q', 'course', 'status', 'from', 'to'].map((k) => params.get(k) || '')

  const set = (k, v) =>
    setParams((p) => {
      v ? p.set(k, v) : p.delete(k)
      return p
    }, { replace: true })

  const needle = q.trim().toLowerCase()
  const rows = applications.filter((a) =>
    (!needle || a.name.toLowerCase().includes(needle) || a.id.toLowerCase().includes(needle)) &&
    (!course || a.course === course) && (!status || a.status === status) &&
    (!from || a.date >= from) && (!to || a.date <= to))

  return (
    <>
      <div className="page-head">
        <div><h1>Applications</h1><p className="muted">{rows.length} of {applications.length} shown</p></div>
        <Link className="btn" to="/applications/new">New application</Link>
      </div>
      <div className="card">
        <div className="filters">
          <SearchBar value={q} onChange={(v) => set('q', v)} placeholder="Name or application ID" />
          <select aria-label="Filter by course" value={course} onChange={(e) => set('course', e.target.value)}>
            <option value="">All courses</option>{COURSES.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
          <select aria-label="Filter by status" value={status} onChange={(e) => set('status', e.target.value)}>
            <option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <label>From <input type="date" value={from} onChange={(e) => set('from', e.target.value)} /></label>
          <label>To <input type="date" value={to} onChange={(e) => set('to', e.target.value)} /></label>
          <button className="btn ghost" onClick={() => setParams({})}>Clear</button>
        </div>
        <DataTable key={params.toString()} rows={rows} initialSort={{ key: 'date', dir: -1 }} empty="No applications match these filters." columns={[
          { key: 'id', label: 'Application ID' },
          { key: 'name', label: 'Student Name' },
          { key: 'course', label: 'Course' },
          { key: 'date', label: 'Application Date', render: (a) => formatDate(a.date) },
          { key: 'score', label: 'Academic Score', value: score, render: (a) => score(a) + '%' },
          { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
          { key: 'actions', label: 'Actions', sortable: false, render: (a) => (
            <div className="row tight">
              <Link className="icon-btn" to={`/applications/${a.id}`} aria-label={`View ${a.id}`} title="View"><Eye size={17} /></Link>
              <Link className="icon-btn" to={`/applications/${a.id}/edit`} aria-label={`Edit ${a.id}`} title="Edit"><Pencil size={17} /></Link>
              <button className="icon-btn danger-text" onClick={() => setTarget(a)} aria-label={`Delete ${a.id}`} title="Delete"><Trash2 size={17} /></button>
            </div>
          ) },
        ]} />
      </div>
      <Modal open={!!target} title="Delete application?" onClose={() => setTarget(null)}
        actions={<>
          <button className="btn ghost" onClick={() => setTarget(null)}>Cancel</button>
          <button className="btn danger" onClick={() => { deleteApplication(target.id); toast(`${target.id} deleted`); setTarget(null) }}>Delete</button>
        </>}>
        <p>{target?.id} for {target?.name} will be permanently removed.</p>
      </Modal>
    </>
  )
}
