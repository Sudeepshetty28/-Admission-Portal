import { STATUS_COLORS } from '../data/mockData.js'

export default function StatusBadge({ status }) {
  return <span className="badge" style={{ '--c': STATUS_COLORS[status] }}>{status}</span>
}
