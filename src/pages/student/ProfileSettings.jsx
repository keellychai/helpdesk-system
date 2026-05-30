import { Bell, Lock, Moon, Palette, User } from 'lucide-react'
import { useState } from 'react'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Tabs from '../../components/ui/Tabs'
import Avatar from '../../components/ui/Avatar'
import ThemeToggle from '../../components/ui/ThemeToggle'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { useTheme } from '../../context/ThemeContext'

export default function ProfileSettings() {
  const { user } = useAuth()
  const { theme } = useTheme()
  const { addToast } = useNotification()
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    email: true, push: true, ticketUpdates: true, marketing: false,
  })

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'security', label: 'Security' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'appearance', label: 'Appearance' },
  ]

  const handleSave = () => {
    addToast({ title: 'Settings saved', message: 'Your changes have been updated.', type: 'success' })
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Settings' }]} />
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">Profile & Settings</h1>

      <Card>
        <CardBody className="flex items-center gap-6 pb-0">
          <Avatar src={user?.avatar} name={user?.name} size="xl" />
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white font-display">{user?.name}</h2>
            <p className="text-sm text-slate-500">{user?.email}</p>
            <p className="text-xs text-slate-400 mt-1">Student ID: {user?.studentId}</p>
          </div>
        </CardBody>
        <div className="px-6 pb-6 mt-6">
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        </div>
      </Card>

      <Card>
        <CardBody className="space-y-5">
          {activeTab === 'profile' && (
            <>
              <Input label="Full Name" defaultValue={user?.name} icon={User} />
              <Input label="Email" defaultValue={user?.email} disabled />
              <Input label="Faculty" defaultValue={user?.faculty} />
              <Input label="Department" defaultValue={user?.department} />
            </>
          )}

          {activeTab === 'security' && (
            <>
              <Input label="Current Password" type="password" icon={Lock} />
              <Input label="New Password" type="password" icon={Lock} />
              <Input label="Confirm New Password" type="password" icon={Lock} />
            </>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email', icon: Bell },
                { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications', icon: Bell },
                { key: 'ticketUpdates', label: 'Ticket Updates', desc: 'Status changes and replies', icon: Bell },
                { key: 'marketing', label: 'News & Announcements', desc: 'University news and updates', icon: Bell },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{item.label}</p>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })}
                    className={`relative h-6 w-11 rounded-full transition-colors ${notifications[item.key] ? 'bg-primary-800' : 'bg-slate-300 dark:bg-slate-600'}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${notifications[item.key] ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <Moon className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Dark Mode</p>
                    <p className="text-xs text-slate-400">Currently: {theme} mode</p>
                  </div>
                </div>
                <ThemeToggle />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <Palette className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Accent Color</p>
                    <p className="text-xs text-slate-400">Deep Blue (default)</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['#1E3A8A', '#6366F1', '#10B981', '#F59E0B'].map((c) => (
                    <button key={c} className="h-8 w-8 rounded-full border-2 border-white shadow" style={{ background: c }} />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
