import { Building2, Mail, Phone, Users } from 'lucide-react'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import { departmentStats } from '../../data/mockData'
import { DEPARTMENTS } from '../../utils/constants'

export default function DepartmentManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Departments' }]} />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display mt-2">Department Management</h1>
        </div>
        <Button icon={Building2}>Add Department</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEPARTMENTS.map((dept, i) => {
          const stats = departmentStats.find((s) => s.department.includes(dept.name.split(' ')[0])) || { count: 0, percentage: 0 }
          return (
            <Card key={dept.id} hover>
              <CardBody>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="h-12 w-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${dept.color}20` }}
                  >
                    <Building2 className="h-6 w-6" style={{ color: dept.color }} />
                  </div>
                  <span className="text-xs font-medium text-slate-400">{stats.percentage}% of total</span>
                </div>
                <CardTitle className="mb-1">{dept.name}</CardTitle>
                <p className="text-sm text-slate-500 mb-4">{stats.count} active tickets</p>
                <div className="space-y-2 text-xs text-slate-400">
                  <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> {dept.id}@university.edu</div>
                  <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> ext. {1000 + i}</div>
                  <div className="flex items-center gap-2"><Users className="h-3.5 w-3.5" /> {3 + i} staff members</div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                  <Button variant="ghost" size="sm" className="flex-1">Edit</Button>
                  <Button variant="secondary" size="sm" className="flex-1">View Tickets</Button>
                </div>
              </CardBody>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
