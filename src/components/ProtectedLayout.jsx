import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Navbar from './Navbar.jsx'
import { useApp } from '../utils/AppContext.jsx'

export default function ProtectedLayout() {
  const { user } = useApp()
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  if (!user) return <Navigate to="/login" replace />

  return (
    <div className={`layout ${collapsed ? 'collapsed' : ''}`}>
      <Sidebar open={open} collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} onClose={() => setOpen(false)} />
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="main">
        <Navbar onMenu={() => setOpen(true)} />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
