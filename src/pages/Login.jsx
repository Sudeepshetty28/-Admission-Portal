import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'
import Field from '../components/Field.jsx'
import { useApp } from '../utils/AppContext.jsx'
import { load } from '../utils/storage.js'
import { isEmail } from '../utils/helpers.js'

const DEMO = { name: 'Admin', email: 'admin@admitpro.edu', password: 'admin123' }

export default function Login() {
  const { user, login } = useApp()
  const [form, setForm] = useState({ email: DEMO.email, password: DEMO.password })
  const [errors, setErrors] = useState({})
  if (user) return <Navigate to="/" replace />

  const submit = (e) => {
    e.preventDefault()
    const email = form.email.trim().toLowerCase()
    if (!isEmail(email)) return setErrors({ email: 'Enter a valid email' })
    const account = [DEMO, ...load('users', [])].find((u) => u.email === email && u.password === form.password)
    if (!account) return setErrors({ password: 'Incorrect email or password' })
    login({ name: account.name, email: account.email })
  }
  const shared = { form, errors, onChange: (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors({}) } }

  return (
    <div className="auth">
      <form className="card" onSubmit={submit} noValidate>
        <span className="logo-mark"><GraduationCap /></span>
        <h1>Sign in to AdmitPro</h1>
        <p className="muted">Demo account is filled in for you.</p>
        <Field {...shared} name="email" label="Email" type="email" />
        <Field {...shared} name="password" label="Password" type="password" />
        <button className="btn block">Sign in</button>
        <p className="muted">No account? <Link to="/register">Create one</Link></p>
      </form>
    </div>
  )
}
