import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Card, { CardBody, CardTitle } from '../ui/Card'
import { departmentStats, monthlyActivity, statusDistribution } from '../../data/mockData'

export function StatusPieChart() {
  return (
    <Card>
      <CardBody>
        <CardTitle className="mb-4">Ticket Status Distribution</CardTitle>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={statusDistribution}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {statusDistribution.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'var(--color-white, #fff)',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          {statusDistribution.map((s) => (
            <div key={s.name} className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
              {s.name} ({s.value})
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  )
}

export function ActivityLineChart() {
  return (
    <Card>
      <CardBody>
        <CardTitle className="mb-4">Monthly Ticket Activity</CardTitle>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthlyActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '12px',
              }}
            />
            <Line
              type="monotone"
              dataKey="tickets"
              stroke="#1E3A8A"
              strokeWidth={2.5}
              dot={{ fill: '#1E3A8A', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardBody>
    </Card>
  )
}

export function DepartmentBarChart() {
  return (
    <Card>
      <CardBody>
        <CardTitle className="mb-4">Tickets by Department</CardTitle>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={departmentStats} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis dataKey="department" type="category" width={100} tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="count" fill="#6366F1" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardBody>
    </Card>
  )
}
