import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { PersonalFields, AcademicFields } from '../components/FormSections.jsx'
import FileUploaders from '../components/FileUploader.jsx'
import Modal from '../components/Modal.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { COURSES, DOCUMENTS } from '../data/mockData.js'
import { load, save, remove } from '../utils/storage.js'
import { nextId, score, today, validateAcademic, validatePersonal } from '../utils/helpers.js'

const STEPS = ['Personal', 'Academic', 'Course', 'Documents', 'Review']

function validate(step, form) {
  if (step === 0) return validatePersonal(form)
  if (step === 1) return validateAcademic(form)
  if (step === 2) return form.course ? {} : { course: 'Choose a course' }
  if (step === 3) {
    const missing = DOCUMENTS.filter((d) => d.required && !form.docs[d.key]).map((d) => d.label)
    return missing.length ? { docs: 'Please upload: ' + missing.join(', ') } : {}
  }
  return {}
}

export default function ApplicationForm() {
  const { id } = useParams()
  const { applications, addApplication, updateApplication, students, toast } = useApp()
  const navigate = useNavigate()
  const existing = id && applications.find((a) => a.id === id)
  const [form, setForm] = useState(() => existing || load('draft', null)?.form || { docs: {} })
  const [step, setStep] = useState(() => (id ? 0 : load('draft', null)?.step || 0))
  const [errors, setErrors] = useState({})
  const [confirm, setConfirm] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [done, setDone] = useState(null)
  const [uploading, setUploading] = useState(0)

  if (id && !existing) return <div className="card">Application not found. <Link to="/applications">Back to list</Link></div>

  const change = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const changeDoc = (key, value) => {
    setForm((f) => {
      const docs = { ...f.docs, [key]: value }
      if (!value) delete docs[key]
      return { ...f, docs }
    })
    setErrors({})
  }
  const next = () => {
    const found = validate(step, form)
    setErrors(found)
    if (!Object.keys(found).length) setStep(step + 1)
  }
  const saveDraft = () =>
    save('draft', { form, step }) ? toast('Draft saved') : toast('Could not save the draft. Browser storage is full.', 'error')

  const trySubmit = () => {
    for (let s = 0; s < 4; s++) {
      const found = validate(s, form)
      if (Object.keys(found).length) {
        setErrors(found)
        return setStep(s)
      }
    }
    setConfirm(true)
  }

  const submit = () => {
    setConfirm(false)
    if (existing) {
      const { id: _id, status, timeline, comments, date, ...changes } = form
      updateApplication(existing.id, (a) => ({
        ...changes,
        timeline: [...a.timeline, { status: a.status, date: today(), note: 'Application details edited' }],
      }))
      toast('Application updated')
      return navigate(`/applications/${existing.id}`)
    }
    const newId = nextId(applications)
    addApplication({
      ...form, id: newId, date: today(), status: 'Submitted', comments: [],
      timeline: [{ status: 'Submitted', date: today(), note: 'Application submitted online' }],
    })
    remove('draft')
    setDone(newId)
  }

  const clear = () => {
    remove('draft')
    setForm({ docs: {} })
    setStep(0)
    setErrors({})
    setAgreed(false)
    setDone(null)
  }

  const prefill = (studentId) => {
    const s = students.find((x) => x.id === studentId)
    if (!s) return
    const { id: _id, ...details } = s
    setForm((f) => ({ ...f, ...details }))
    setErrors({})
  }

  if (done)
    return (
      <div className="card success">
        <span className="success-icon"><Check size={34} /></span>
        <h2>Application submitted</h2>
        <p>Your application ID is <strong>{done}</strong></p>
        <div className="row wrap center">
          <Link className="btn" to={`/applications/${done}`}>View application</Link>
          <button className="btn ghost" onClick={clear}>Start another</button>
        </div>
      </div>
    )

  const shared = { form, errors, onChange: change }
  const review = [
    ['Name', form.name], ['Email', form.email], ['Phone', form.phone], ['Date of birth', form.dob], ['Gender', form.gender],
    ['Address', [form.address, form.city, form.state].filter(Boolean).join(', ')], ['10th', form.tenth && form.tenth + '%'],
    ['12th', form.twelfth && form.twelfth + '%'], ['Academic score', form.tenth && form.twelfth ? score(form) + '%' : ''],
    ['Previous school', form.school], ['Academic year', form.year], ['Course', form.course],
    ['Documents', DOCUMENTS.filter((d) => form.docs[d.key]).map((d) => d.label).join(', ')],
  ]

  return (
    <>
      <div className="page-head">
        <div><h1>{existing ? `Edit ${existing.id}` : 'New Application'}</h1><p className="muted">Step {step + 1} of 5</p></div>
        {!existing && <button className="btn ghost" onClick={clear}>Clear form</button>}
      </div>
      <div className="card">
        <div className="bar big"><span style={{ width: ((step + 1) / 5) * 100 + '%' }} /></div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s} className={i === step ? 'current' : i < step ? 'complete' : ''}>
              <button type="button" disabled={i >= step || uploading > 0} onClick={() => setStep(i)}>
                <b>{i < step ? <Check size={14} /> : i + 1}</b><span>{s}</span>
              </button>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <>
            {!existing && students.length > 0 && (
              <div className="field">
                <label htmlFor="prefill">Fill from a registered student</label>
                <select id="prefill" value="" onChange={(e) => prefill(e.target.value)}>
                  <option value="">Select…</option>
                  {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.email})</option>)}
                </select>
              </div>
            )}
            <PersonalFields {...shared} />
          </>
        )}
        {step === 1 && <AcademicFields {...shared} />}
        {step === 2 && (
          <>
            <div className="grid courses">
              {COURSES.map((c) => (
                <button type="button" key={c.name} className={`course ${form.course === c.name ? 'selected' : ''}`} aria-pressed={form.course === c.name} onClick={() => change('course', c.name)}>
                  <strong>{c.name}</strong><span className="muted">{c.seats} seats</span>
                </button>
              ))}
            </div>
            {errors.course && <p className="error-text">{errors.course}</p>}
          </>
        )}
        {step === 3 && (
          <>
            <FileUploaders docs={form.docs} onChange={changeDoc} onBusy={(n) => setUploading((u) => u + n)} />
            {errors.docs && <p className="error-text">{errors.docs}</p>}
          </>
        )}
        {step === 4 && (
          <>
            <dl className="details">{review.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || '—'}</dd></div>)}</dl>
            <label className="check"><input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} /> I confirm that these details are correct.</label>
          </>
        )}

        <div className="row between wrap form-actions">
          <button className="btn ghost" disabled={step === 0 || uploading > 0} onClick={() => { setErrors({}); setStep(step - 1) }}>Previous</button>
          <div className="row">
            {!existing && <button className="btn ghost" disabled={uploading > 0} onClick={saveDraft}>Save draft</button>}
            {step < 4
              ? <button className="btn" disabled={uploading > 0} onClick={next}>Next</button>
              : <button className="btn" disabled={!agreed} onClick={trySubmit}>{existing ? 'Save changes' : 'Submit application'}</button>}
          </div>
        </div>
      </div>

      <Modal open={confirm} title={existing ? 'Save changes?' : 'Submit application?'} onClose={() => setConfirm(false)}
        actions={<><button className="btn ghost" onClick={() => setConfirm(false)}>Cancel</button><button className="btn" onClick={submit}>Confirm</button></>}>
        <p>{existing ? `This updates ${existing.id}.` : `Submit the application of ${form.name} for ${form.course}?`}</p>
      </Modal>
    </>
  )
}
