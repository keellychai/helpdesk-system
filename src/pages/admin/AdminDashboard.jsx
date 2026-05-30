import { motion } from 'framer-motion'
import { Activity, BarChart3, Clock, Star, Ticket, Users } from 'lucide-react'
import { ActivityLineChart, DepartmentBarChart, StatusPieChart } from '../../components/charts/DashboardCharts'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import { adminStats, recentActivity, staffMembers, tickets } from '../../data/mockData'
import { DEPARTMENTS } from '../../utils/constants'

const stats = [
  { label: 'Total Tickets', value: adminStats.totalTickets.toLocaleString(), icon: Ticket, color: 'bg-blue-500' },
  { label: 'Open Tickets', value: adminStats.openTickets, icon: BarChart3, color: 'bg-amber-500' },
  { label: 'Resolved Today', value: adminStats.resolvedToday, icon: Activity, color: 'bg-emerald-500' },
  { label: 'Avg Resolution', value: adminStats.avgResolutionTime, icon: Clock, color: 'bg-indigo-500' },
  { label: 'Satisfaction', value: `${adminStats.satisfactionRate}%`, icon: Star, color: 'bg-purple-500' },
  { label: 'Active Staff', value: adminStats.activeStaff, icon: Users, color: 'bg-pink-500' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Overview' }]} />
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display mt-2">Admin Dashboard</h1>
        <p className="text-sm text-slate-500">System-wide analytics and performance metrics</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-4">
              <div className={`h-10 w-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <p className="text-xs text-slate-500">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white font-display">{stat.value}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <StatusPieChart />
        <div className="lg:col-span-2"><ActivityLineChart /></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <DepartmentBarChart />
        <Card>
          <CardBody>
            <CardTitle className="mb-4">Priority Heatmap</CardTitle>
            <div className="grid grid-cols-4 gap-2">
              {['urgent', 'high', 'medium', 'low'].map((p) => (
                <div key={p} className="text-center">
                  <div
                    className={`h-16 rounded-lg flex items-center justify-center text-white font-bold text-lg capitalize ${
                      p === 'urgent' ? 'bg-red-500' : p === 'high' ? 'bg-amber-500' : p === 'medium' ? 'bg-blue-500' : 'bg-slate-400'
                    }`}
                    style={{ opacity: p === 'urgent' ? 1 : p === 'high' ? 0.8 : p === 'medium' ? 0.6 : 0.4 }}
                  >
                    {p === 'urgent' ? 12 : p === 'high' ? 28 : p === 'medium' ? 35 : 14}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 capitalize">{p}</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardBody>
            <CardTitle className="mb-4">Staff Performance</CardTitle>
            <div className="space-y-3">
              {staffMembers.map((staff) => (
                <div key={staff.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <Avatar src={staff.avatar} name={staff.name} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{staff.name}</p>
                    <p className="text-xs text-slate-400">{staff.department}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary-800 dark:text-primary-300">{staff.tickets}</p>
                    <p className="text-xs text-slate-400">tickets</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <CardTitle className="mb-4">Recent Activity</CardTitle>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <div className="h-2 w-2 rounded-full bg-primary-600 mt-2 shrink-0" />
                  <div>
                    <p className="text-slate-700 dark:text-slate-300">{activity.action}</p>
                    <p className="text-xs text-slate-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardBody>
          <CardTitle className="mb-4">Recent Tickets</CardTitle>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  {['ID', 'Subject', 'Department', 'Priority', 'Status', 'Assigned'].map((h) => (
                    <th key={h} className="text-left py-3 px-2 text-xs font-medium text-slate-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tickets.slice(0, 5).map((t) => (
                  <tr key={t.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-2 font-mono text-primary-600">{t.id}</td>
                    <td className="py-3 px-2 truncate max-w-[200px]">{t.subject}</td>
                    <td className="py-3 px-2">{DEPARTMENTS.find((d) => d.id === t.department)?.name}</td>
                    <td className="py-3 px-2"><PriorityBadge priority={t.priority} /></td>
                    <td className="py-3 px-2"><StatusBadge status={t.status} /></td>
                    <td className="py-3 px-2 text-slate-500">{t.assignedTo || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
