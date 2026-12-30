import { useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'

export default function DataTable({ columns, rows, pageSize = 8, initialSort, empty = 'No records found.' }) {
  const [sort, setSort] = useState(initialSort || null)
  const [page, setPage] = useState(1)

  const col = columns.find((c) => c.key === sort?.key)
  const get = (row) => (col.value ? col.value(row) : row[col.key])
  const sorted = col
    ? [...rows].sort((a, b) => String(get(a)).localeCompare(String(get(b)), undefined, { numeric: true }) * sort.dir)
    : rows
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const current = Math.min(page, pages)
  const visible = sorted.slice((current - 1) * pageSize, current * pageSize)

  const toggle = (key) => {
    setSort((s) => ({ key, dir: s?.key === key ? -s.dir : 1 }))
    setPage(1)
  }

  return (
    <>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} aria-sort={sort?.key === c.key ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined}>
                  {c.sortable === false ? c.label : (
                    <button onClick={() => toggle(c.key)}>
                      {c.label}
                      {sort?.key !== c.key ? <ArrowUpDown size={13} /> : sort.dir === 1 ? <ArrowUp size={13} /> : <ArrowDown size={13} />}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id}>
                {columns.map((c) => <td key={c.key} data-label={c.label}>{c.render ? c.render(row) : row[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="empty">{empty}</p>}
      </div>
      {rows.length > pageSize && (
        <div className="row between pager">
          <span className="muted">{(current - 1) * pageSize + 1}–{Math.min(current * pageSize, rows.length)} of {rows.length}</span>
          <div className="row">
            <button className="btn ghost" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
            <span>Page {current} of {pages}</span>
            <button className="btn ghost" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
          </div>
        </div>
      )}
    </>
  )
}
