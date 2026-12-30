import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'
import Field from '../components/Field.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { load, save } from '../utils/storage.js'
import { isEmail } from '../utils/helpers.js'

// Demo-only accounts kept in localStorage. A real system needs a server to handle passwords.
export default function Register() {
  const { user, login } = useApp()
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})
  if (user) return <Navigate to="/" replace />

  const submit = (e) => {
    e.preventDefault()
    const email = (form.email || '').trim().toLowerCase()
    const users = load('users', [])
    const found = {}
    if (!form.name?.trim()) found.name = 'Name is required'
    if (!isEmail(email)) found.email = 'Enter a valid email'
    else if (email === 'admin@admitpro.edu' || users.some((u) => u.email === email)) found.email = 'Account already exists'
    if ((form.password || '').length < 6) found.password = 'Use at least 6 characters'
    if (form.password !== form.confirm) found.confirm = 'Passwords do not match'
    setErrors(found)
    if (Object.keys(found).length) return
    save('users', [...users, { name: form.name.trim(), email, password: form.password }])
    login({ name: form.name.trim(), email })
  }
  const shared = { form, errors, onChange: (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors({}) } }

  return (
    <div className="auth">
      <form className="card" onSubmit={submit} noValidate>
        <span className="logo-mark"><GraduationCap /></span>
        <h1>Create your account</h1>
        <p className="muted">Demo only. Do not use a real password.</p>
        <Field {...shared} name="name" label="Full name" />
        <Field {...shared} name="email" label="Email" type="email" />
        <Field {...shared} name="password" label="Password" type="password" />
        <Field {...shared} name="confirm" label="Confirm password" type="password" />
        <button className="btn block">Register</button>
        <p className="muted">Have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </div>
  )
}
