import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, Clock, Plus, Ticket } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ActivityLineChart, DepartmentBarChart, StatusPieChart } from '../../components/charts/DashboardCharts'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import Pagination from '../../components/ui/Pagination'
import { dashboardStats, tickets } from '../../data/mockData'
import { DEPARTMENTS } from '../../utils/constants'

const statCards = [
  { label: 'Total Tickets', value: dashboardStats.totalTickets, icon: Ticket, color: 'bg-blue-500' },
  { label: 'Pending', value: dashboardStats.pendingTickets, icon: AlertCircle, color: 'bg-amber-500' },
  { label: 'Resolved', value: dashboardStats.resolvedTickets, icon: CheckCircle, color: 'bg-emerald-500' },
  { label: 'Avg Response', value: dashboardStats.avgResponseTime, icon: Clock, color: 'bg-indigo-500' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumbs items={[{ label: 'Dashboard' }]} />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display mt-2">Dashboard</h1>
          <p className="text-sm text-slate-500">Welcome back! Here&apos;s your ticket overview.</p>
        </div>
        <Link to="/dashboard/submit">
          <Button icon={Plus}>New Ticket</Button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card hover className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 font-display">{stat.value}</p>
                </div>
                <div className={`h-12 w-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1"><StatusPieChart /></div>
        <div className="lg:col-span-2"><ActivityLineChart /></div>
      </div>

      <DepartmentBarChart />

      <Card>
        <CardBody>
          <div className="flex items-center justify-between mb-6">
            <CardTitle>Recent Tickets</CardTitle>
            <Link to="/dashboard/submit" className="text-sm text-primary-600 hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  {['Ticket #', 'Subject', 'Department', 'Priority', 'Status', 'Last Updated'].map((h) => (
                    <th key={h} className="text-left py-3 px-2 text-xs font-medium text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => {
                  const dept = DEPARTMENTS.find((d) => d.id === ticket.department)
                  return (
                    <tr key={ticket.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-2">
                        <Link to={`/dashboard/tickets/${ticket.id}`} className="text-primary-600 font-medium hover:underline font-mono text-xs">
                          {ticket.ticketNumber || ticket.id}
                        </Link>
                      </td>
                      <td className="py-3 px-2 text-slate-700 dark:text-slate-300 max-w-[200px] truncate">{ticket.subject}</td>
                      <td className="py-3 px-2 text-slate-500">{dept?.name}</td>
                      <td className="py-3 px-2"><PriorityBadge priority={ticket.priority} /></td>
                      <td className="py-3 px-2"><StatusBadge status={ticket.status} /></td>
                      <td className="py-3 px-2 text-slate-400">{new Date(ticket.updatedAt).toLocaleDateString()}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />
        </CardBody>
      </Card>
    </div>
  )
}
