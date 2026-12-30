import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FileUploaders from '../components/FileUploader.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { DOCUMENTS } from '../data/mockData.js'

export default function DocumentUpload() {
  const { applications, updateApplication } = useApp()
  const [params, setParams] = useSearchParams()
  const [uploading, setUploading] = useState(0)
  const app = applications.find((a) => a.id === params.get('id')) || applications[0]

  if (!app) return <div className="card">No applications yet. <Link to="/applications/new">Create one</Link></div>

  const change = (key, value) =>
    updateApplication(app.id, (a) => {
      const docs = { ...a.docs, [key]: value }
      if (!value) delete docs[key]
      return { docs }
    })
  const done = DOCUMENTS.filter((d) => app.docs[d.key]).length

  return (
    <>
      <div className="page-head"><div><h1>Document Upload</h1><p className="muted">Uploads are simulated and stay in this browser. Fields marked * are required.</p></div></div>
      <div className="card">
        <div className="field">
          <label htmlFor="applicant">Applicant</label>
          <select id="applicant" value={app.id} disabled={uploading > 0} onChange={(e) => setParams({ id: e.target.value })}>
            {applications.map((a) => <option key={a.id} value={a.id}>{a.id} · {a.name}</option>)}
          </select>
        </div>
        <div className="row between"><span>{done} of {DOCUMENTS.length} uploaded</span><Link to={`/applications/${app.id}`}>View application</Link></div>
        <div className="bar big"><span style={{ width: (done / DOCUMENTS.length) * 100 + '%' }} /></div>
        <FileUploaders key={app.id} docs={app.docs} onChange={change} onBusy={(n) => setUploading((u) => u + n)} />
      </div>
    </>
  )
}
