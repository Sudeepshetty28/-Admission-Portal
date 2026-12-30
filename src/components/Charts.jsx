import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { COURSES, STATUSES, STATUS_COLORS } from '../data/mockData.js'

const tip = { contentStyle: { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10 }, itemStyle: { color: 'var(--text)' }, labelStyle: { color: 'var(--text)' } }
const axis = { tick: { fill: 'var(--muted)', fontSize: 12 }, axisLine: false, tickLine: false }

export function TrendChart({ applications }) {
  const months = {}
  ;[...applications].sort((a, b) => a.date.localeCompare(b.date)).forEach((a) => {
    const key = a.date.slice(0, 7)
    months[key] = (months[key] || 0) + 1
  })
  const data = Object.entries(months).map(([k, count]) => ({ month: new Date(k + '-01T00:00:00').toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }), count }))
  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data} margin={{ left: -22, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7C3AED" stopOpacity={0.35} />
            <stop offset="1" stopColor="#7C3AED" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--border)" vertical={false} />
        <XAxis dataKey="month" {...axis} />
        <YAxis allowDecimals={false} {...axis} />
        <Tooltip {...tip} />
        <Area type="monotone" dataKey="count" name="Applications" stroke="#7C3AED" strokeWidth={3} fill="url(#fill)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function CourseChart({ applications }) {
  const data = COURSES.map((c) => ({ course: c.short, count: applications.filter((a) => a.course === c.name).length }))
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ left: -22, right: 8, top: 8 }}>
        <CartesianGrid stroke="var(--border)" vertical={false} />
        <XAxis dataKey="course" interval={0} {...axis} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
        <YAxis allowDecimals={false} {...axis} />
        <Tooltip {...tip} cursor={{ fill: 'var(--soft)', opacity: 0.5 }} />
        <Bar dataKey="count" name="Applications" fill="#7C3AED" radius={[6, 6, 0, 0]} maxBarSize={44} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function StatusChart({ applications }) {
  const data = STATUSES.map((name) => ({ name, value: applications.filter((a) => a.status === name).length }))
  return (
    <>
      <ResponsiveContainer width="100%" height={190}>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
            {data.map((d) => <Cell key={d.name} fill={STATUS_COLORS[d.name]} />)}
          </Pie>
          <Tooltip {...tip} />
        </PieChart>
      </ResponsiveContainer>
      <div className="legend">
        {data.map((d) => <span key={d.name}><i style={{ background: STATUS_COLORS[d.name] }} />{d.name} ({d.value})</span>)}
      </div>
    </>
  )
}
