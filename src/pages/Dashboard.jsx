import { Link } from 'react-router-dom'
import { BadgeCheck, Clock, FilePlus2, Files, ListChecks, Send, Trophy, UserPlus, XCircle, ClipboardCheck } from 'lucide-react'
import StatCard from '../components/StatCard.jsx'
import DataTable from '../components/DataTable.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { TrendChart, CourseChart, StatusChart } from '../components/Charts.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { COURSES, STATUS_COLORS } from '../data/mockData.js'
import { formatDate } from '../utils/helpers.js'

export default function Dashboard() {
  const { applications, user } = useApp()
  const count = (s) => applications.filter((a) => a.status === s).length
  const seats = COURSES.reduce((n, c) => n + c.seats, 0)
  const recent = [...applications].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Welcome, {user.name}</h1>
          <p className="muted">Here is how admissions are going.</p>
        </div>
        <div className="row wrap">
          <Link className="btn" to="/applications/new"><FilePlus2 size={17} /> New application</Link>
          <Link className="btn ghost" to="/students/register"><UserPlus size={17} /> Register student</Link>
          <Link className="btn ghost" to="/review"><ClipboardCheck size={17} /> Review queue</Link>
          <Link className="btn ghost" to="/merit-list"><Trophy size={17} /> Merit list</Link>
        </div>
      </div>

      <div className="grid stats">
        <StatCard label="Total Applications" value={applications.length} icon={Files} color="#7C3AED" />
        <StatCard label="Submitted" value={count('Submitted')} icon={Send} color={STATUS_COLORS.Submitted} />
        <StatCard label="Under Review" value={count('Under Review')} icon={Clock} color={STATUS_COLORS['Under Review']} />
        <StatCard label="Shortlisted" value={count('Shortlisted')} icon={ListChecks} color={STATUS_COLORS.Shortlisted} />
        <StatCard label="Admitted" value={count('Admitted')} icon={BadgeCheck} color={STATUS_COLORS.Admitted} />
        <StatCard label="Rejected" value={count('Rejected')} icon={XCircle} color={STATUS_COLORS.Rejected} />
      </div>

      <div className="grid two">
        <section className="card"><h3>Application trend</h3><TrendChart applications={applications} /></section>
        <section className="card"><h3>Course-wise applications</h3><CourseChart applications={applications} /></section>
        <section className="card"><h3>Status distribution</h3><StatusChart applications={applications} /></section>
        <section className="card">
          <h3>Admission progress</h3>
          <p className="muted">Admitted students against {seats} seats</p>
          {COURSES.map((c) => {
            const n = applications.filter((a) => a.course === c.name && a.status === 'Admitted').length
            return (
              <div key={c.name} className="progress-row">
                <div className="row between"><span>{c.short}</span><span className="muted">{n} / {c.seats}</span></div>
                <div className="bar"><span style={{ width: Math.min(100, (n / c.seats) * 100) + '%' }} /></div>
              </div>
            )
          })}
        </section>
      </div>

      <section className="card">
        <div className="row between"><h3>Recent applications</h3><Link to="/applications">View all</Link></div>
        <DataTable rows={recent} columns={[
          { key: 'id', label: 'ID', render: (a) => <Link to={`/applications/${a.id}`}>{a.id}</Link> },
          { key: 'name', label: 'Student' },
          { key: 'course', label: 'Course' },
          { key: 'date', label: 'Date', render: (a) => formatDate(a.date) },
          { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
        ]} />
      </section>
    </>
  )
}
