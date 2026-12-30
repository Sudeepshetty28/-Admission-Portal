import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, UserPlus, FilePlus2, Files, Upload, ClipboardCheck, Trophy, BadgeCheck, BarChart3, GraduationCap, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'

const ITEMS = [
  ['/', 'Dashboard', LayoutDashboard],
  ['/students/register', 'Student Registration', UserPlus],
  ['/applications/new', 'New Application', FilePlus2],
  ['/applications', 'Applications', Files],
  ['/documents', 'Document Upload', Upload],
  ['/review', 'Application Review', ClipboardCheck],
  ['/merit-list', 'Merit List', Trophy],
  ['/confirmation', 'Admission Confirmation', BadgeCheck],
  ['/reports', 'Reports', BarChart3],
]

export default function Sidebar({ open, collapsed, onToggle, onClose }) {
  const { pathname } = useLocation()
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="logo">
        <span className="logo-mark"><GraduationCap size={22} /></span>
        <span className="label">AdmitPro</span>
        <button className="icon-btn mobile-only push" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
      </div>
      <nav>
        {ITEMS.map(([to, label, Icon]) => (
          // "Applications" also stays active on detail and edit pages, but not on "New Application".
          <NavLink key={to} to={to} end={to === '/' || to === '/applications/new'} title={label} aria-label={label}
            className={({ isActive }) => (isActive && !(to === '/applications' && pathname === '/applications/new') ? 'active' : '')}>
            <Icon size={19} />
            <span className="label">{label}</span>
          </NavLink>
        ))}
      </nav>
      <button className="collapse-btn" onClick={onToggle} aria-label="Collapse sidebar">
        {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        <span className="label">Collapse</span>
      </button>
    </aside>
  )
}
