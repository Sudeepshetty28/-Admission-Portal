import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, FileText, UploadCloud } from 'lucide-react'
import { DOCUMENTS } from '../data/mockData.js'

// Downscale images so previews fit comfortably in localStorage.
function thumbnail(file) {
  return new Promise((resolve) => {
    if (!file.type.startsWith('image/')) return resolve(null)
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, 240 / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(img.width * scale))
      canvas.height = Math.max(1, Math.round(img.height * scale))
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.75))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(null)
    }
    img.src = url
  })
}

function Uploader({ doc, value, onChange, onBusy }) {
  const [progress, setProgress] = useState(null)
  const [error, setError] = useState('')
  const input = useRef(null)
  const timer = useRef(null)
  const busy = useRef(false)

  const setBusy = (b) => {
    if (busy.current !== b) {
      busy.current = b
      onBusy?.(b ? 1 : -1)
    }
  }
  useEffect(() => () => {
    clearInterval(timer.current)
    setBusy(false)
  }, [])

  const pick = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (!doc.types.includes(file.type)) return setError('This file type is not allowed')
    if (file.size > doc.maxMB * 1024 * 1024) return setError(`File is larger than ${doc.maxMB} MB`)
    setError('')
    setBusy(true)
    setProgress(0)
    const preview = await thumbnail(file)
    let p = 0
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      p += 10
      setProgress(p)
      if (p >= 100) {
        clearInterval(timer.current)
        setProgress(null)
        setBusy(false)
        onChange(doc.key, { name: file.name, size: file.size, type: file.type, preview })
      }
    }, 80)
  }

  const formats = doc.types.map((t) => t.split('/')[1].replace('jpeg', 'jpg').toUpperCase()).join(', ')

  return (
    <div className={`upload ${value ? 'done' : ''}`}>
      <div className="upload-thumb">
        {value?.preview ? <img src={value.preview} alt={`${doc.label} preview`} /> : value ? <FileText /> : <UploadCloud />}
      </div>
      <div className="upload-info">
        <strong>{doc.label}{doc.required && <span className="req"> *</span>}</strong>
        {value ? (
          <small className="file-name"><CheckCircle2 size={13} /> {value.name} · {Math.max(1, Math.round(value.size / 1024))} KB</small>
        ) : <small className="muted">{formats} · max {doc.maxMB} MB</small>}
        {progress !== null && <div className="bar"><span style={{ width: progress + '%' }} /></div>}
        {error && <span className="error-text">{error}</span>}
      </div>
      <div className="row">
        <input ref={input} type="file" hidden accept={doc.types.join(',')} onChange={pick} data-doc={doc.key} />
        <button type="button" className="btn ghost" disabled={progress !== null} onClick={() => input.current.click()}>{value ? 'Replace' : 'Upload'}</button>
        {value && progress === null && <button type="button" className="btn ghost danger-text" onClick={() => onChange(doc.key, null)}>Remove</button>}
      </div>
    </div>
  )
}

export default function FileUploaders({ docs, onChange, onBusy }) {
  return (
    <div className="grid two">
      {DOCUMENTS.map((d) => <Uploader key={d.key} doc={d} value={docs[d.key]} onChange={onChange} onBusy={onBusy} />)}
    </div>
  )
}
