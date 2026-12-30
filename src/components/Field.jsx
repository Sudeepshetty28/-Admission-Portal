// Labelled input/select/textarea with an inline error message.
export default function Field({ label, name, form, errors, onChange, options, textarea, full, ...rest }) {
  const props = {
    id: name,
    name,
    value: form[name] ?? '',
    onChange: (e) => onChange(name, e.target.value),
    'aria-invalid': !!errors[name],
    ...rest,
  }
  return (
    <div className={`field ${full ? 'full' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {options ? (
        <select {...props}>
          <option value="">Select…</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : textarea ? <textarea rows={3} {...props} /> : <input {...props} />}
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  )
}
