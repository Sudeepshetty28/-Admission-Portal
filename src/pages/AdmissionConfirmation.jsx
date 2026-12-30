import { useState } from 'react'
import DataTable from '../components/DataTable.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import Modal from '../components/Modal.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { COURSES } from '../data/mockData.js'
import { formatDate, score } from '../utils/helpers.js'

export default function AdmissionConfirmation() {
  const { applications, setStatus, toast } = useApp()
  const [confirm, setConfirm] = useState(null)
  const [letter, setLetter] = useState(null)
  const rows = applications.filter((a) => a.status === 'Merit List' || a.status === 'Admitted')
  const full = (a) => applications.filter((x) => x.course === a.course && x.status === 'Admitted').length >= COURSES.find((c) => c.name === a.course).seats

  return (
    <>
      <div className="page-head"><div><h1>Admission Confirmation</h1><p className="muted">Confirm merit-listed students and print admission letters.</p></div></div>
      <div className="card">
        <DataTable rows={rows} initialSort={{ key: 'status', dir: -1 }} empty="No merit-listed students yet." columns={[
          { key: 'id', label: 'Application ID' },
          { key: 'name', label: 'Student' },
          { key: 'course', label: 'Course' },
          { key: 'score', label: 'Score', value: score, render: (a) => score(a) + '%' },
          { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
          { key: 'action', label: 'Action', sortable: false, render: (a) => a.status === 'Admitted'
            ? <button className="btn ghost" onClick={() => setLetter(a)}>View letter</button>
            : <button className="btn" disabled={full(a)} onClick={() => setConfirm(a)}>{full(a) ? 'Seats full' : 'Confirm'}</button> },
        ]} />
      </div>
      <Modal open={!!confirm} title="Confirm admission?" onClose={() => setConfirm(null)}
        actions={<>
          <button className="btn ghost" onClick={() => setConfirm(null)}>Cancel</button>
          <button className="btn" onClick={() => { setStatus(confirm.id, 'Admitted'); toast(`${confirm.name} admitted`); setConfirm(null) }}>Confirm</button>
        </>}>
        <p>Admit {confirm?.name} to {confirm?.course}?</p>
      </Modal>
      <Modal open={!!letter} title="Admission letter" onClose={() => setLetter(null)}
        actions={<button className="btn" onClick={() => window.print()}>Print / Save as PDF</button>}>
        {letter && (
          <div className="letter">
            <h2>AdmitPro College</h2>
            <p>Dear <strong>{letter.name}</strong>,</p>
            <p>Your admission to <strong>{letter.course}</strong> for the academic year {letter.year} is confirmed.</p>
            <p>Application ID: {letter.id}<br />Confirmed on: {formatDate(letter.timeline.at(-1)?.date)}</p>
            <p>Admissions Office</p>
          </div>
        )}
      </Modal>
    </>
  )
}
