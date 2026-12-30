import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FileText } from 'lucide-react'
import StatusBadge from '../components/StatusBadge.jsx'
import Modal from '../components/Modal.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { DOCUMENTS, STATUSES } from '../data/mockData.js'
import { formatDate, score } from '../utils/helpers.js'

const Info = ({ title, items }) => (
  <section className="card">
    <h3>{title}</h3>
    <dl className="details">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </section>
)

export default function ApplicationDetails() {
  const { id } = useParams()
  const { applications, setStatus, toast } = useApp()
  const [pending, setPending] = useState(null)
  const [comment, setComment] = useState('')
  const a = applications.find((x) => x.id === id)

  if (!a) return <div className="card">Application not found. <Link to="/applications">Back to list</Link></div>

  const close = () => {
    setPending(null)
    setComment('')
  }
  const apply = () => {
    setStatus(a.id, pending, comment)
    toast(`${a.id} is now ${pending}`)
    close()
  }
  // Approve moves an application one stage forward.
  const nextStage = { Submitted: 'Under Review', 'Under Review': 'Shortlisted', Shortlisted: 'Merit List', 'Merit List': 'Admitted' }[a.status]

  return (
    <>
      <div className="page-head">
        <div>
          <Link to="/applications">← Applications</Link>
          <h1>{a.name}</h1>
          <p className="muted">{a.id} · Applied {formatDate(a.date)} <StatusBadge status={a.status} /></p>
        </div>
        <div className="row wrap">
          <Link className="btn ghost" to={`/applications/${a.id}/edit`}>Edit</Link>
          {nextStage && <button className="btn success-btn" onClick={() => setPending(nextStage)}>Approve → {nextStage}</button>}
          {a.status !== 'Rejected' && <button className="btn danger" onClick={() => setPending('Rejected')}>Reject</button>}
          <select aria-label="Update status" value="" onChange={(e) => setPending(e.target.value)}>
            <option value="" disabled>Update status…</option>
            {STATUSES.filter((s) => s !== a.status).map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid two">
        <Info title="Personal details" items={[['Email', a.email], ['Phone', a.phone], ['Date of birth', formatDate(a.dob)], ['Gender', a.gender], ['Address', `${a.address}, ${a.city}, ${a.state}`]]} />
        <Info title="Academic details" items={[['10th', a.tenth + '%'], ['12th', a.twelfth + '%'], ['Academic score', score(a) + '%'], ['Previous school', a.school], ['Academic year', a.year], ['Selected course', a.course]]} />
        <section className="card">
          <h3>Uploaded documents</h3>
          {DOCUMENTS.map((d) => (
            <div key={d.key} className="doc-row">
              {a.docs[d.key]?.preview ? <img src={a.docs[d.key].preview} alt={d.label} /> : <FileText size={22} />}
              <div><strong>{d.label}</strong><small className="muted">{a.docs[d.key]?.name || 'Not uploaded'}</small></div>
            </div>
          ))}
          <Link to={`/documents?id=${a.id}`}>Manage documents</Link>
        </section>
        <section className="card">
          <h3>Application timeline</h3>
          <ul className="timeline">
            {a.timeline.map((t, i) => <li key={i}><strong>{t.note}</strong><small className="muted">{formatDate(t.date)}</small></li>)}
          </ul>
          <h3>Reviewer comments</h3>
          {a.comments.length ? a.comments.map((c, i) => (
            <blockquote key={i}>{c.text}<small className="muted">{c.by} · {formatDate(c.date)}</small></blockquote>
          )) : <p className="muted">No comments yet.</p>}
        </section>
      </div>

      <Modal open={!!pending} title={`Change status to ${pending}?`} onClose={close}
        actions={<><button className="btn ghost" onClick={close}>Cancel</button><button className="btn" onClick={apply}>Confirm</button></>}>
        <div className="field">
          <label htmlFor="comment">Reviewer comment (optional)</label>
          <textarea id="comment" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
        </div>
      </Modal>
    </>
  )
}
