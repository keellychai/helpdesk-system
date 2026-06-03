import { Filter, Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Card, { CardBody } from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'
import Pagination from '../../components/ui/Pagination'
import { Select } from '../../components/ui/Input'
import { tickets } from '../../data/mockData'
import { DEPARTMENTS, PRIORITIES, STATUSES } from '../../utils/constants'

export default function TicketManagement() {
  const [search, setSearch] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState({ status: '', priority: '', department: '' })
  const [page, setPage] = useState(1)

  const filtered = tickets.filter((t) => {
    const matchSearch = t.subject.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !filters.status || t.status === filters.status
    const matchPriority = !filters.priority || t.priority === filters.priority
    const matchDept = !filters.department || t.department === filters.department
    return matchSearch && matchStatus && matchPriority && matchDept
  })

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Tickets' }]} />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">Ticket Management</h1>
        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tickets..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
          <Button variant="secondary" icon={SlidersHorizontal} onClick={() => setFilterOpen(true)}>
            <span className="hidden sm:inline">Filters</span>
            <Filter className="sm:hidden h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30">
                  {['Ticket #', 'Subject', 'Department', 'Priority', 'Status', 'Assigned To', 'Updated', 'Actions'].map((h) => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-4 font-mono text-primary-600 text-xs">{ticket.ticketNumber || ticket.id}</td>
                    <td className="py-3 px-4 max-w-[200px] truncate">{ticket.subject}</td>
                    <td className="py-3 px-4 text-slate-500">{DEPARTMENTS.find((d) => d.id === ticket.department)?.name}</td>
                    <td className="py-3 px-4"><PriorityBadge priority={ticket.priority} /></td>
                    <td className="py-3 px-4"><StatusBadge status={ticket.status} /></td>
                    <td className="py-3 px-4 text-slate-500">{ticket.assignedTo || 'Unassigned'}</td>
                    <td className="py-3 px-4 text-slate-400">{new Date(ticket.updatedAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      <Link to={`/dashboard/tickets/${ticket.id}`} className="text-primary-600 hover:underline text-sm">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 border-t border-slate-100 dark:border-slate-800">
            <Pagination currentPage={page} totalPages={3} onPageChange={setPage} />
          </div>
        </CardBody>
      </Card>

      <Modal open={filterOpen} onClose={() => setFilterOpen(false)} title="Filter Tickets" size="md">
        <div className="space-y-4">
          <Select
            label="Status"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            options={[{ value: '', label: 'All Statuses' }, ...STATUSES.map((s) => ({ value: s.id, label: s.label }))]}
          />
          <Select
            label="Priority"
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            options={[{ value: '', label: 'All Priorities' }, ...PRIORITIES.map((p) => ({ value: p.id, label: p.label }))]}
          />
          <Select
            label="Department"
            value={filters.department}
            onChange={(e) => setFilters({ ...filters, department: e.target.value })}
            options={[{ value: '', label: 'All Departments' }, ...DEPARTMENTS.map((d) => ({ value: d.id, label: d.name }))]}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setFilters({ status: '', priority: '', department: '' })}>Clear</Button>
            <Button onClick={() => setFilterOpen(false)}>Apply Filters</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
