import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  CircleDot,
  Hourglass,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '../../utils/cn'
import Button from './Button'
import Modal from './Modal'

const CONFETTI = [
  { y: -160, x: 18, rotate: 24 }, { y: -140, x: 32, rotate: 110 }, { y: -180, x: 46, rotate: 270 },
  { y: -130, x: 60, rotate: 75 }, { y: -170, x: 72, rotate: 200 }, { y: -150, x: 84, rotate: 340 },
  { y: -190, x: 25, rotate: 50 }, { y: -135, x: 40, rotate: 160 }, { y: -175, x: 55, rotate: 300 },
  { y: -145, x: 68, rotate: 90 }, { y: -185, x: 78, rotate: 220 }, { y: -125, x: 88, rotate: 10 },
  { y: -165, x: 12, rotate: 130 }, { y: -155, x: 92, rotate: 260 },
]

const STAGES = [
  { id: 'work', label: 'In Progress', description: 'Department is working on a solution', icon: Hourglass },
  { id: 'provided', label: 'Solution Provided', description: 'Awaiting student review', icon: Send },
  { id: 'confirmed', label: 'Confirmed', description: 'Closed and archived', icon: CheckCircle2 },
]

function currentStage(status) {
  if (status === 'closed' || status === 'resolved') return 2
  if (status === 'awaiting_confirmation') return 1
  return 0
}

export default function ResolutionConfirmation({
  status,
  resolution,
  role = 'student',
  assignedTo,
  onMarkProvided,
  onReopen,
  onConfirm,
  onRequestMore,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [requestOpen, setRequestOpen] = useState(false)
  const [markOpen, setMarkOpen] = useState(false)
  const [reopenOpen, setReopenOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [solutionSummary, setSolutionSummary] = useState(resolution?.summary || '')
  const [celebrate, setCelebrate] = useState(false)

  const stageIdx = currentStage(status)
  const isAwaiting = status === 'awaiting_confirmation'
  const isClosed = status === 'closed'

  const handleConfirm = () => {
    setConfirmOpen(false)
    onConfirm?.()
    setCelebrate(true)
    setTimeout(() => setCelebrate(false), 2500)
  }

  return (
    <section
      aria-labelledby="resolution-heading"
      className={cn(
        'relative overflow-hidden rounded-2xl border shadow-[var(--shadow-card)]',
        isClosed
          ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 dark:border-emerald-800/60 dark:from-emerald-950/30 dark:via-slate-900 dark:to-emerald-950/20'
          : isAwaiting
            ? 'border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 via-white to-fuchsia-50 dark:border-fuchsia-800/60 dark:from-fuchsia-950/30 dark:via-slate-900 dark:to-fuchsia-950/20'
            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
      )}
    >
      <AnimatePresence>
        {celebrate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            {CONFETTI.map((seed, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, x: '50%', opacity: 0, scale: 0 }}
                animate={{
                  y: seed.y,
                  x: `${seed.x}%`,
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.6],
                  rotate: seed.rotate,
                }}
                transition={{ duration: 1.6, delay: i * 0.04, ease: 'easeOut' }}
                className={cn(
                  'absolute bottom-4 h-2 w-2 rounded-sm',
                  i % 3 === 0 ? 'bg-emerald-500' : i % 3 === 1 ? 'bg-amber-400' : 'bg-fuchsia-500'
                )}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={cn(
            'h-10 w-10 rounded-xl flex items-center justify-center',
            isClosed ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300' :
            isAwaiting ? 'bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300' :
            'bg-slate-100 dark:bg-slate-800 text-slate-500'
          )}>
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h2 id="resolution-heading" className="text-base font-semibold text-slate-900 dark:text-white font-display">Resolution Confirmation</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Both sides must agree before this ticket can close.</p>
          </div>
        </div>
        <StatusIndicator status={status} />
      </div>

      <div className="px-6 pt-5">
        <ProgressTrack stageIdx={stageIdx} />
      </div>

      <div className="px-6 py-5">
        {!isAwaiting && !isClosed && status !== 'resolved' && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <Hourglass className="h-5 w-5 text-slate-400 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-white">Waiting for the department</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {assignedTo ? `${assignedTo} is working on this ticket.` : 'A staff member will pick this up shortly.'} Once a solution is provided, you will be asked to confirm.
              </p>
            </div>
          </div>
        )}

        {isAwaiting && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-fuchsia-200 dark:border-fuchsia-800/60">
              <div className="flex items-center justify-between gap-3 mb-2">
                <p className="text-sm font-semibold text-fuchsia-700 dark:text-fuchsia-300 inline-flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" /> Solution provided by {resolution?.adminMarkedBy || assignedTo || 'Support'}
                </p>
                {resolution?.adminMarkedAt && (
                  <span className="text-xs text-slate-400">{new Date(resolution.adminMarkedAt).toLocaleString()}</span>
                )}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {resolution?.summary || 'The department has provided a solution and is awaiting your confirmation.'}
              </p>
            </div>

            {role === 'student' ? (
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setConfirmOpen(true)} icon={CheckCircle2} className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25">
                  Confirm Resolved
                </Button>
                <Button variant="secondary" icon={RotateCcw} onClick={() => setRequestOpen(true)}>
                  Request Further Assistance
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" icon={RotateCcw} onClick={() => setReopenOpen(true)}>
                  Reopen Ticket
                </Button>
                <p className="text-xs text-slate-400 self-center">Waiting on student to confirm. You can reopen if more work is needed.</p>
              </div>
            )}
          </div>
        )}

        {isClosed && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60"
          >
            <div className="flex items-start gap-3">
              <span className="h-10 w-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">Resolved & closed</p>
                <p className="text-xs text-emerald-700/80 dark:text-emerald-300/80 mt-0.5">
                  {resolution?.studentConfirmedAt
                    ? `Student confirmed on ${new Date(resolution.studentConfirmedAt).toLocaleString()}.`
                    : 'This ticket is closed.'}
                </p>
                {resolution?.summary && (
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">{resolution.summary}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {!isAwaiting && !isClosed && role === 'admin' && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
            <Button icon={Send} onClick={() => setMarkOpen(true)}>Mark Solution Provided</Button>
            <Button variant="ghost" icon={RotateCcw} onClick={() => onReopen?.()}>Reopen Ticket</Button>
          </div>
        )}
      </div>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Confirm resolution?" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            By confirming, you accept the solution and this ticket will be closed. You won&apos;t be able to reply unless you reopen it.
          </p>
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60">
            <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">Solution summary</p>
            <p className="text-sm text-emerald-900 dark:text-emerald-100 mt-1">{resolution?.summary || 'No summary provided.'}</p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button icon={CheckCircle2} className="bg-emerald-600 hover:bg-emerald-700" onClick={handleConfirm}>
              Yes, close ticket
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={requestOpen} onClose={() => setRequestOpen(false)} title="Request further assistance" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tell the department what is still not working. The ticket will return to <strong>In Progress</strong>.
          </p>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="What still needs to be resolved?"
            rows={4}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 resize-none"
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setRequestOpen(false)}>Cancel</Button>
            <Button icon={RotateCcw} onClick={() => { setRequestOpen(false); onRequestMore?.(feedback); setFeedback('') }}>
              Send & reopen
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={markOpen} onClose={() => setMarkOpen(false)} title="Mark solution provided" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Summarize the fix. The student will be notified and asked to confirm.
          </p>
          <textarea
            value={solutionSummary}
            onChange={(e) => setSolutionSummary(e.target.value)}
            placeholder="Describe the fix or resolution provided..."
            rows={4}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 resize-none"
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setMarkOpen(false)}>Cancel</Button>
            <Button icon={Send} onClick={() => { setMarkOpen(false); onMarkProvided?.(solutionSummary) }}>
              Notify student
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={reopenOpen} onClose={() => setReopenOpen(false)} title="Reopen ticket?" size="sm">
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          The ticket will return to <strong>In Progress</strong> and the student will be notified.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setReopenOpen(false)}>Cancel</Button>
          <Button variant="danger" icon={RotateCcw} onClick={() => { setReopenOpen(false); onReopen?.() }}>Reopen ticket</Button>
        </div>
      </Modal>
    </section>
  )
}

function StatusIndicator({ status }) {
  const config = {
    awaiting_confirmation: { icon: AlertCircle, label: 'Awaiting Student', cls: 'text-fuchsia-700 bg-fuchsia-100 dark:bg-fuchsia-950/40 dark:text-fuchsia-300', pulse: true },
    closed: { icon: CheckCircle2, label: 'Closed', cls: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300' },
    resolved: { icon: CheckCircle2, label: 'Resolved', cls: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300' },
    in_progress: { icon: CircleDot, label: 'In Progress', cls: 'text-indigo-700 bg-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-300' },
    pending: { icon: Hourglass, label: 'Pending', cls: 'text-amber-700 bg-amber-100 dark:bg-amber-950/40 dark:text-amber-300' },
    open: { icon: CircleDot, label: 'Open', cls: 'text-blue-700 bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300' },
  }
  const cfg = config[status] || config.open
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium', cfg.cls)}>
      {cfg.pulse && <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-current opacity-50 animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-current" /></span>}
      <cfg.icon className="h-3.5 w-3.5" />
      {cfg.label}
    </span>
  )
}

function ProgressTrack({ stageIdx }) {
  return (
    <ol className="grid grid-cols-3 gap-2">
      {STAGES.map((s, i) => {
        const completed = i < stageIdx
        const active = i === stageIdx
        return (
          <li key={s.id} className="relative">
            <div className={cn(
              'rounded-xl border px-3 py-3 transition-colors',
              active && 'border-fuchsia-300 bg-fuchsia-50 dark:bg-fuchsia-950/40 dark:border-fuchsia-700',
              completed && 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-700',
              !active && !completed && 'border-slate-200 bg-slate-50 dark:bg-slate-800/40 dark:border-slate-700'
            )}>
              <div className="flex items-center gap-2">
                <span className={cn(
                  'h-7 w-7 rounded-full flex items-center justify-center shrink-0',
                  completed && 'bg-emerald-500 text-white',
                  active && 'bg-fuchsia-500 text-white',
                  !active && !completed && 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                )}>
                  {completed ? <CheckCircle2 className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{s.label}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{s.description}</p>
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

