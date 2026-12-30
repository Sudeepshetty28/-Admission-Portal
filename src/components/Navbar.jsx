import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, LogOut, Menu, Moon, Sun } from 'lucide-react'
import SearchBar from './SearchBar.jsx'
import { useApp } from '../utils/AppContext.jsx'

export default function Navbar({ onMenu }) {
  const { user, logout, theme, setTheme, notes, setNotes } = useApp()
  const [query, setQuery] = useState('')
  const [menu, setMenu] = useState(null)
  const ref = useRef(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const unread = notes.filter((n) => !n.read).length

  useEffect(() => setMenu(null), [pathname])
  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setMenu(null)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const submit = (e) => {
    e.preventDefault()
    navigate(`/applications?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="navbar">
      <button className="icon-btn mobile-only" onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
      <form onSubmit={submit} className="nav-search">
        <SearchBar value={query} onChange={setQuery} placeholder="Search name or application ID" />
      </form>
      <div className="nav-actions" ref={ref}>
        <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle dark mode">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="icon-btn" aria-label="Notifications" onClick={() => {
          setMenu(menu === 'notes' ? null : 'notes')
          setNotes((n) => n.map((x) => ({ ...x, read: true })))
        }}>
          <Bell size={20} />
          {unread > 0 && <span className="dot">{unread}</span>}
        </button>
        <button className="avatar" aria-label="Profile menu" onClick={() => setMenu(menu === 'profile' ? null : 'profile')}>
          {user.name.slice(0, 1).toUpperCase()}
        </button>
        {menu === 'notes' && (
          <div className="dropdown">
            <strong>Notifications</strong>
            {notes.length ? notes.map((n) => <p key={n.id}>{n.text}</p>) : <p>Nothing new.</p>}
          </div>
        )}
        {menu === 'profile' && (
          <div className="dropdown">
            <strong>{user.name}</strong>
            <p className="muted">{user.email}</p>
            <button className="btn ghost" onClick={logout}><LogOut size={16} /> Sign out</button>
          </div>
        )}
      </div>
    </header>
  )
}
