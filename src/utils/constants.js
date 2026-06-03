export const DEPARTMENTS = [
  { id: 'it', name: 'IT Support', icon: 'Monitor', color: '#3B82F6' },
  { id: 'academic', name: 'Academic Affairs', icon: 'GraduationCap', color: '#8B5CF6' },
  { id: 'finance', name: 'Finance', icon: 'Wallet', color: '#10B981' },
  { id: 'student', name: 'Student Affairs', icon: 'Users', color: '#F59E0B' },
  { id: 'library', name: 'Library', icon: 'BookOpen', color: '#EC4899' },
  { id: 'facilities', name: 'Facilities Management', icon: 'Building2', color: '#6366F1' },
]

export const PRIORITIES = [
  { id: 'unassigned', label: 'Awaiting Assessment', color: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 ring-1 ring-slate-200/70 dark:ring-slate-700' },
  { id: 'low', label: 'Low', color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
  { id: 'medium', label: 'Medium', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  { id: 'high', label: 'High', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  { id: 'urgent', label: 'Critical', color: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' },
]

export const ASSIGNABLE_PRIORITIES = ['low', 'medium', 'high', 'urgent']

export const STATUSES = [
  { id: 'open', label: 'Open', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300' },
  { id: 'pending', label: 'Pending', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  { id: 'awaiting_confirmation', label: 'Awaiting Student Confirmation', color: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/40 dark:text-fuchsia-300 ring-1 ring-fuchsia-200/60 dark:ring-fuchsia-700/40' },
  { id: 'resolved', label: 'Resolved', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
  { id: 'closed', label: 'Closed', color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' },
]

export const ACTIVITY_STAGES = {
  investigation: {
    label: 'Investigation',
    color: 'text-sky-700 dark:text-sky-300',
    bg: 'bg-sky-100 dark:bg-sky-900/40',
    ring: 'ring-sky-200 dark:ring-sky-800',
    dot: 'bg-sky-500',
  },
  resolution: {
    label: 'Resolution',
    color: 'text-violet-700 dark:text-violet-300',
    bg: 'bg-violet-100 dark:bg-violet-900/40',
    ring: 'ring-violet-200 dark:ring-violet-800',
    dot: 'bg-violet-500',
  },
  communication: {
    label: 'Communication',
    color: 'text-amber-700 dark:text-amber-300',
    bg: 'bg-amber-100 dark:bg-amber-900/40',
    ring: 'ring-amber-200 dark:ring-amber-800',
    dot: 'bg-amber-500',
  },
  closure: {
    label: 'Closure',
    color: 'text-emerald-700 dark:text-emerald-300',
    bg: 'bg-emerald-100 dark:bg-emerald-900/40',
    ring: 'ring-emerald-200 dark:ring-emerald-800',
    dot: 'bg-emerald-500',
  },
}

export const TICKET_NUMBER_PREFIX = 'UNI-2026'

export const FACULTIES = [
  'Faculty of Engineering',
  'Faculty of Business',
  'Faculty of Science',
  'Faculty of Arts & Humanities',
  'Faculty of Medicine',
  'Faculty of Law',
]
