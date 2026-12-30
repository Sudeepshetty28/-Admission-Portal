import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { DOCUMENTS } from '../data/mockData.js'
import { formatDate, score } from '../utils/helpers.js'

export default function ApplicationReview() {
  const { applications, setStatus, toast } = useApp()
  const [comments, setComments] = useState({})
  const queue = applications
    .filter((a) => a.status === 'Submitted' || a.status === 'Under Review')
    .sort((a, b) => a.date.localeCompare(b.date))

  const act = (a, status) => {
    setStatus(a.id, status, comments[a.id])
    setComments((c) => ({ ...c, [a.id]: '' }))
    toast(`${a.name}: ${status}`)
  }

  return (
    <>
      <div className="page-head"><div><h1>Application Review</h1><p className="muted">{queue.length} waiting, oldest first</p></div></div>
      {!queue.length && <div className="card">The review queue is empty.</div>}
      <div className="grid two">
        {queue.map((a) => {
          const missing = DOCUMENTS.filter((d) => d.required && !a.docs[d.key])
          return (
            <article className="card" key={a.id}>
              <div className="row between wrap"><h3>{a.name}</h3><StatusBadge status={a.status} /></div>
              <p className="muted"><Link to={`/applications/${a.id}`}>{a.id}</Link> · {formatDate(a.date)}</p>
              <p>{a.course}<br /><strong>{score(a)}%</strong> academic score</p>
              <p className={missing.length ? 'error-text' : 'ok-text'}>{missing.length ? `Missing: ${missing.map((d) => d.label).join(', ')}` : 'All required documents uploaded'}</p>
              <textarea rows={2} placeholder="Reviewer comment" aria-label={`Comment for ${a.name}`} value={comments[a.id] || ''} onChange={(e) => setComments((c) => ({ ...c, [a.id]: e.target.value }))} />
              <div className="row wrap end">
                {a.status === 'Submitted' && <button className="btn ghost" onClick={() => act(a, 'Under Review')}>Start review</button>}
                <button className="btn success-btn" disabled={missing.length > 0} onClick={() => act(a, 'Shortlisted')}>Shortlist</button>
                <button className="btn danger" onClick={() => act(a, 'Rejected')}>Reject</button>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
