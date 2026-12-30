import { useState } from 'react'
import { Link } from 'react-router-dom'
import DataTable from '../components/DataTable.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { COURSES } from '../data/mockData.js'
import { downloadCsv, score } from '../utils/helpers.js'

export default function MeritList() {
  const { applications, setStatus, toast } = useApp()
  const [name, setName] = useState(COURSES[0].name)
  const course = COURSES.find((c) => c.name === name)

  const ranked = applications
    .filter((a) => a.course === name && ['Shortlisted', 'Merit List', 'Admitted'].includes(a.status))
    .sort((a, b) => score(b) - score(a) || b.twelfth - a.twelfth || a.date.localeCompare(b.date))
    .map((a, i) => ({ ...a, rank: i + 1, score: score(a) }))
  const taken = ranked.filter((a) => a.status !== 'Shortlisted').length
  const free = Math.max(0, course.seats - taken)
  const eligible = ranked.filter((a) => a.status === 'Shortlisted').slice(0, free)

  const publish = () => {
    eligible.forEach((a) => setStatus(a.id, 'Merit List'))
    toast(`${eligible.length} student(s) added to the merit list`)
  }

  return (
    <>
      <div className="page-head">
        <div><h1>Merit List</h1><p className="muted">Ranked by the average of 10th and 12th. Ties go to the higher 12th mark.</p></div>
        <div className="row wrap">
          <button className="btn ghost" disabled={!ranked.length} onClick={() => downloadCsv(`merit-${course.short}.csv`, [['Rank', 'ID', 'Name', 'Score', 'Status'], ...ranked.map((a) => [a.rank, a.id, a.name, a.score, a.status])])}>Export CSV</button>
          <button className="btn" disabled={!eligible.length} onClick={publish}>Publish next {eligible.length || ''}</button>
        </div>
      </div>
      <div className="card">
        <div className="filters">
          <select aria-label="Course" value={name} onChange={(e) => setName(e.target.value)}>{COURSES.map((c) => <option key={c.name}>{c.name}</option>)}</select>
          <span className="muted">{course.seats} seats · {taken} allotted · {free} free</span>
        </div>
        <DataTable key={name} rows={ranked} pageSize={10} empty="No shortlisted students for this course yet." columns={[
          { key: 'rank', label: 'Rank' },
          { key: 'name', label: 'Student', render: (a) => <Link to={`/applications/${a.id}`}>{a.name}</Link> },
          { key: 'id', label: 'Application ID' },
          { key: 'score', label: 'Score', render: (a) => a.score + '%' },
          { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
        ]} />
      </div>
    </>
  )
}
