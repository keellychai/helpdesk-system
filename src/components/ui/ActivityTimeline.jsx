import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Database,
  FileSearch,
  Inbox,
  Lock,
  Mail,
  MessageSquare,
  Network,
  RefreshCcw,
  Search,
  Send,
  ShieldCheck,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { ACTIVITY_STAGES } from '../../utils/constants'
import { cn } from '../../utils/cn'
import Avatar from './Avatar'
import EmptyState from './EmptyState'

const ACTION_ICONS = [
  { match: /assigned/i, icon: UserCheck },
  { match: /diagnos/i, icon: Search },
  { match: /reviewed|review/i, icon: FileSearch },
  { match: /information/i, icon: ClipboardList },
  { match: /network|configuration/i, icon: Network },
  { match: /account|verified/i, icon: ShieldCheck },
  { match: /replicate|software/i, icon: RefreshCcw },
  { match: /log/i, icon: FileSearch },
  { match: /password|reset/i, icon: Lock },
  { match: /database|sync/i, icon: Database },
  { match: /screenshot|responded|reply/i, icon: MessageSquare },
  { match: /provided|solution/i, icon: Send },
  { match: /awaiting/i, icon: Mail },
  { match: /confirm/i, icon: CheckCircle2 },
  { match: /closed/i, icon: CheckCircle2 },
  { match: /created/i, icon: Inbox },
  { match: /staff|user/i, icon: Users },
]

function iconFor(action) {
  const found = ACTION_ICONS.find((m) => m.match.test(action))
  return found?.icon || Wrench
}

const stageOrder = ['investigation', 'communication', 'resolution', 'closure']

export default function ActivityTimeline({ entries = [], emptyTitle = 'No activity yet', emptyDescription = 'Activity on this ticket will appear here as the department investigates and updates progress.' }) {
  const [expanded, setExpanded] = useState({})
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(
    () => entries.filter((e) => filter === 'all' || e.stage === filter),
    [entries, filter]
  )

  const stageCounts = useMemo(() => {
    const counts = { all: entries.length }
    stageOrder.forEach((s) => {
      counts[s] = entries.filter((e) => e.stage === s).length
    })
    return counts
  }, [entries])

  if (!entries.length) {
    return (
      <EmptyState
        icon={ClipboardList}
        title={emptyTitle}
        description={emptyDescription}
      />
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <FilterPill active={filter === 'all'} onClick={() => setFilter('all')} label="All" count={stageCounts.all} />
        {stageOrder.map((stage) => {
          const cfg = ACTIVITY_STAGES[stage]
          return (
            <FilterPill
              key={stage}
              active={filter === stage}
              onClick={() => setFilter(stage)}
              label={cfg.label}
              count={stageCounts[stage]}
              dotClass={cfg.dot}
            />
          )
        })}
      </div>

      <ol className="relative space-y-2">
        <span aria-hidden className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-slate-200 via-slate-200 to-transparent dark:from-slate-700 dark:via-slate-700/80" />
        {filtered.map((entry, idx) => {
          const stage = ACTIVITY_STAGES[entry.stage] || ACTIVITY_STAGES.investigation
          const Icon = iconFor(entry.action)
          const isOpen = expanded[entry.id] ?? false
          return (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="relative pl-12"
            >
              <span
                className={cn(
                  'absolute left-0 top-1 h-10 w-10 rounded-2xl flex items-center justify-center ring-2 ring-white dark:ring-slate-900',
                  stage.bg,
                  stage.color
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className={cn(
                'rounded-2xl border bg-white dark:bg-slate-900 transition-all',
                'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              )}>
                <button
                  type="button"
                  onClick={() => setExpanded({ ...expanded, [entry.id]: !isOpen })}
                  className="w-full text-left px-4 py-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider', stage.bg, stage.color)}>
                        <span className={cn('h-1.5 w-1.5 rounded-full', stage.dot)} />
                        {stage.label}
                      </span>
                      <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{entry.action}</p>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Avatar src={entry.avatar} name={entry.user} size="xs" />
                      <span className="font-medium text-slate-700 dark:text-slate-300">{entry.user}</span>
                      {entry.role && <span className="text-slate-400">· {entry.role}</span>}
                      {entry.department && (
                        <>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span>{entry.department}</span>
                        </>
                      )}
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <time>{new Date(entry.time).toLocaleString()}</time>
                    </div>
                  </div>
                  {entry.detail && (
                    <span className="text-slate-400 shrink-0 mt-1">
                      {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </span>
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && entry.detail && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-3 pt-1 border-t border-slate-100 dark:border-slate-800">
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{entry.detail}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}

function FilterPill({ active, onClick, label, count, dotClass }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors',
        active
          ? 'border-primary-300 bg-primary-50 text-primary-800 dark:bg-primary-950/40 dark:border-primary-700 dark:text-primary-300'
          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
      )}
    >
      {dotClass && <span className={cn('h-1.5 w-1.5 rounded-full', dotClass)} />}
      {label}
      <span className="text-slate-400">{count}</span>
    </button>
  )
}
