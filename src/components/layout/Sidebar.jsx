import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  Calendar,
  ChevronLeft,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Shield,
  Ticket,
  Users,
  X,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { cn } from '../../utils/cn'
import Avatar from '../ui/Avatar'

const studentLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/submit', icon: Plus, label: 'Submit Ticket' },
  { to: '/dashboard/calendar', icon: Calendar, label: 'Calendar' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Overview' },
  { to: '/admin/tickets', icon: Ticket, label: 'Tickets' },
  { to: '/admin/departments', icon: Building2, label: 'Departments' },
  { to: '/admin/staff', icon: Users, label: 'Staff' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar({ collapsed, onCollapse, mobileOpen, onMobileClose, isAdmin }) {
  const location = useLocation()
  const { user, logout } = useAuth()
  const links = isAdmin ? adminLinks : studentLinks

  const content = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100 dark:border-slate-800">
        <div className="h-9 w-9 rounded-xl bg-primary-800 flex items-center justify-center shrink-0">
          <Shield className="h-5 w-5 text-white" />
        </div>
        {!collapsed && (
          <div>
            <h1 className="font-display font-bold text-slate-900 dark:text-white">UniDesk</h1>
            <p className="text-xs text-slate-400">{isAdmin ? 'Admin Portal' : 'Student Portal'}</p>
          </div>
        )}
        <button
          onClick={onCollapse}
          className="hidden lg:flex ml-auto p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')} />
        </button>
        <button onClick={onMobileClose} className="lg:hidden ml-auto p-1.5" aria-label="Close menu">
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        {links.map((link) => {
          const active = location.pathname === link.to
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={onMobileClose}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                active
                  ? 'bg-primary-800 text-white shadow-lg shadow-primary-800/25'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              )}
            >
              <link.icon className="h-5 w-5 shrink-0" />
              {!collapsed && link.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <div className={cn('flex items-center gap-3', collapsed && 'justify-center')}>
          <Avatar src={user?.avatar} name={user?.name} size="md" />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          )}
        </div>
        <button
          onClick={logout}
          className={cn(
            'mt-3 flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors',
            collapsed && 'justify-center'
          )}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && 'Sign Out'}
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside
        className={cn(
          'hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-40 transition-all duration-300',
          collapsed ? 'w-[72px]' : 'w-64'
        )}
      >
        {content}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden"
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
