import DataTable from '../components/DataTable.jsx'
import { CourseChart, StatusChart, TrendChart } from '../components/Charts.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { COURSES } from '../data/mockData.js'
import { downloadCsv, score } from '../utils/helpers.js'

export default function Reports() {
  const { applications } = useApp()
  const summary = COURSES.map((c) => {
    const list = applications.filter((a) => a.course === c.name)
    const admitted = list.filter((a) => a.status === 'Admitted').length
    return {
      id: c.name, course: c.name, total: list.length, admitted,
      rejected: list.filter((a) => a.status === 'Rejected').length,
      avg: list.length ? (list.reduce((n, a) => n + score(a), 0) / list.length).toFixed(1) : '0.0',
      fill: Math.round((admitted / c.seats) * 100),
    }
  })
  const exportAll = () => downloadCsv('applications.csv', [
    ['ID', 'Name', 'Email', 'Course', 'Date', 'Score', 'Status'],
    ...applications.map((a) => [a.id, a.name, a.email, a.course, a.date, score(a), a.status]),
  ])

  return (
    <>
      <div className="page-head">
        <div><h1>Reports</h1><p className="muted">Live figures from the applications in this browser.</p></div>
        <div className="row wrap">
          <button className="btn ghost" onClick={() => window.print()}>Print</button>
          <button className="btn" onClick={exportAll}>Export CSV</button>
        </div>
      </div>
      <section className="card">
        <h3>Course summary</h3>
        <DataTable rows={summary} pageSize={10} columns={[
          { key: 'course', label: 'Course' },
          { key: 'total', label: 'Applications' },
          { key: 'admitted', label: 'Admitted' },
          { key: 'rejected', label: 'Rejected' },
          { key: 'avg', label: 'Average score', render: (r) => r.avg + '%' },
          { key: 'fill', label: 'Seats filled', render: (r) => r.fill + '%' },
        ]} />
      </section>
      <div className="grid two">
        <section className="card"><h3>Monthly applications</h3><TrendChart applications={applications} /></section>
        <section className="card"><h3>Course demand</h3><CourseChart applications={applications} /></section>
        <section className="card"><h3>Status breakdown</h3><StatusChart applications={applications} /></section>
      </div>
    </>
  )
}
