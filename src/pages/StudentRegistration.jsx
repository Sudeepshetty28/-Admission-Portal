import { useState } from 'react'
import { PersonalFields, AcademicFields } from '../components/FormSections.jsx'
import DataTable from '../components/DataTable.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { validateAcademic, validatePersonal } from '../utils/helpers.js'

export default function StudentRegistration() {
  const { students, setStudents, toast } = useApp()
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})

  const change = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const reset = () => {
    setForm({})
    setErrors({})
  }
  const submit = (e) => {
    e.preventDefault()
    const found = { ...validatePersonal(form), ...validateAcademic(form) }
    if (!found.email && students.some((s) => s.email.toLowerCase() === form.email.trim().toLowerCase()))
      found.email = 'This email is already registered'
    setErrors(found)
    if (Object.keys(found).length) return toast('Please fix the highlighted fields', 'error')
    setStudents((list) => [{ ...form, id: 'STU-' + Date.now().toString().slice(-8) }, ...list])
    toast(`${form.name} registered successfully`)
    reset()
  }
  const shared = { form, errors, onChange: change }

  return (
    <>
      <div className="page-head"><div><h1>Student Registration</h1><p className="muted">All fields are required.</p></div></div>
      <form className="card" onSubmit={submit} noValidate>
        <h3>Personal details</h3>
        <PersonalFields {...shared} />
        <h3>Academic details</h3>
        <AcademicFields {...shared} />
        <div className="row end">
          <button type="button" className="btn ghost" onClick={reset}>Reset</button>
          <button className="btn">Register student</button>
        </div>
      </form>
      <section className="card">
        <h3>Registered students ({students.length})</h3>
        <DataTable rows={students} pageSize={5} empty="No students registered yet." columns={[
          { key: 'id', label: 'Student ID' },
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'phone', label: 'Phone' },
          { key: 'year', label: 'Year' },
        ]} />
      </section>
    </>
  )
}
