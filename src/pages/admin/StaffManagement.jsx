import { Plus, UserPlus } from 'lucide-react'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import { staffMembers } from '../../data/mockData'

export default function StaffManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Staff' }]} />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display mt-2">Staff Assignment</h1>
          <p className="text-sm text-slate-500">Manage staff members and ticket assignments</p>
        </div>
        <Button icon={UserPlus}>Add Staff</Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {staffMembers.map((staff) => (
          <Card key={staff.id} hover>
            <CardBody>
              <div className="flex items-center gap-4">
                <Avatar src={staff.avatar} name={staff.name} size="lg" />
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{staff.name}</h3>
                  <p className="text-sm text-slate-500">{staff.department}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="primary">{staff.tickets} active tickets</Badge>
                    <Badge variant="success">Online</Badge>
                  </div>
                </div>
                <Button variant="secondary" size="sm" icon={Plus}>Assign</Button>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Workload</span>
                  <span>{Math.min(staff.tickets * 4, 100)}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-primary-600 transition-all"
                    style={{ width: `${Math.min(staff.tickets * 4, 100)}%` }}
                  />
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card>
        <CardBody>
          <CardTitle className="mb-4">Unassigned Tickets Queue</CardTitle>
          <p className="text-sm text-slate-500 text-center py-8">
            3 tickets awaiting staff assignment. Use the Assign button to distribute workload.
          </p>
        </CardBody>
      </Card>
    </div>
  )
}
