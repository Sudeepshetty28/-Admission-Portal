export default function StatCard({ label, value, icon: Icon, color, hint }) {
  return (
    <div className="card stat">
      <span className="stat-icon" style={{ background: color + '1f', color }}><Icon size={21} /></span>
      <div>
        <p className="muted">{label}</p>
        <h2>{value}</h2>
        {hint && <small className="muted">{hint}</small>}
      </div>
    </div>
  )
}
