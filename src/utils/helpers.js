export const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local time

export const formatDate = (d) =>
  d ? new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

export const score = (a) => Math.round(((Number(a.tenth) + Number(a.twelfth)) / 2) * 100) / 100

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const isPhone = (v) => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^\+91/, ''))
export const isPercent = (v) => String(v).trim() !== '' && Number(v) >= 0 && Number(v) <= 100

export function nextId(applications, year = new Date().getFullYear()) {
  const max = applications.reduce((m, a) => Math.max(m, Number(a.id.split('-')[2]) || 0), 0)
  return `ADM-${year}-${String(max + 1).padStart(4, '0')}`
}

export function validatePersonal(f) {
  const e = {}
  if (!f.name?.trim()) e.name = 'Full name is required'
  if (!f.email?.trim()) e.email = 'Email is required'
  else if (!isEmail(f.email)) e.email = 'Enter a valid email, like name@example.com'
  if (!f.phone?.trim()) e.phone = 'Phone number is required'
  else if (!isPhone(f.phone)) e.phone = 'Enter a 10-digit mobile number starting with 6–9'
  if (!f.dob) e.dob = 'Date of birth is required'
  else if (f.dob >= today()) e.dob = 'Date of birth must be in the past'
  if (!f.gender) e.gender = 'Select a gender'
  if (!f.address?.trim()) e.address = 'Address is required'
  if (!f.city?.trim()) e.city = 'City is required'
  if (!f.state) e.state = 'Select a state'
  return e
}

export function validateAcademic(f) {
  const e = {}
  if (!isPercent(f.tenth)) e.tenth = 'Enter a percentage from 0 to 100'
  if (!isPercent(f.twelfth)) e.twelfth = 'Enter a percentage from 0 to 100'
  if (!f.school?.trim()) e.school = 'Previous school is required'
  if (!f.year) e.year = 'Select an academic year'
  return e
}

export function downloadCsv(filename, rows) {
  // Prefix formula-like cells so spreadsheet apps treat them as text.
  const cell = (v) => {
    let s = String(v ?? '')
    if (/^[=+\-@]/.test(s)) s = "'" + s
    return `"${s.replace(/"/g, '""')}"`
  }
  const blob = new Blob(['\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\n')], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = Object.assign(document.createElement('a'), { href: url, download: filename })
  a.click()
  URL.revokeObjectURL(url)
}
