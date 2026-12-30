import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { createApplications } from '../data/mockData.js'
import { load, save, remove } from './storage.js'
import { today } from './helpers.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

function usePersisted(key, initial) {
  const [value, setValue] = useState(() => load(key, typeof initial === 'function' ? initial() : initial))
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(!save(key, value)), [key, value])
  return [value, setValue, failed]
}

export function AppProvider({ children }) {
  const [applications, setApplications, storageFailed] = usePersisted('applications', createApplications)
  const [students, setStudents] = usePersisted('students', [])
  const [theme, setTheme] = usePersisted('theme', 'light')
  const [notes, setNotes] = usePersisted('notifications', [
    { id: 1, text: '4 applications are waiting for review', read: false },
    { id: 2, text: 'Merit list can now be generated', read: false },
  ])
  const [user, setUser] = useState(() => load('session', null))
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toast = useCallback((message, type = 'success') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
  }, [])

  const notify = (text) => setNotes((n) => [{ id: Date.now() + Math.random(), text, read: false }, ...n].slice(0, 8))

  const login = (u) => {
    save('session', u)
    setUser(u)
  }
  const logout = () => {
    remove('session')
    setUser(null)
  }

  const addApplication = (app) => {
    setApplications((list) => [app, ...list])
    notify(`New application ${app.id} from ${app.name}`)
  }
  const updateApplication = (id, change) =>
    setApplications((list) => list.map((a) => (a.id === id ? { ...a, ...(typeof change === 'function' ? change(a) : change) } : a)))
  const deleteApplication = (id) => setApplications((list) => list.filter((a) => a.id !== id))

  const setStatus = (id, status, comment) =>
    updateApplication(id, (a) => ({
      status,
      timeline: status === a.status ? a.timeline : [...a.timeline, { status, date: today(), note: `Status changed from ${a.status} to ${status}` }],
      comments: comment?.trim() ? [...a.comments, { by: user?.name || 'Reviewer', date: today(), text: comment.trim() }] : a.comments,
    }))

  const value = {
    applications, addApplication, updateApplication, deleteApplication, setStatus,
    students, setStudents, theme, setTheme, notes, setNotes, user, login, logout, toast,
  }

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {storageFailed && <div className="toast error">Browser storage is full or blocked. Changes will not be saved.</div>}
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>
        ))}
      </div>
    </Ctx.Provider>
  )
}
