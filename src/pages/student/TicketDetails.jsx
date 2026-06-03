import { motion } from 'framer-motion'
import {
  Bold,
  Calendar,
  Check,
  Copy,
  File,
  Inbox,
  Italic,
  Link2,
  List,
  Mail,
  MessageCircle,
  Paperclip,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import ActivityTimeline from '../../components/ui/ActivityTimeline'
import Avatar from '../../components/ui/Avatar'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import EmptyState from '../../components/ui/EmptyState'
import ResolutionConfirmation from '../../components/ui/ResolutionConfirmation'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { tickets } from '../../data/mockData'
import { ASSIGNABLE_PRIORITIES, DEPARTMENTS, PRIORITIES } from '../../utils/constants'
import { cn } from '../../utils/cn'

export default function TicketDetails() {
  const { id } = useParams()
  const original = useMemo(() => tickets.find((t) => t.id === id) || tickets[0], [id])
  const dept = DEPARTMENTS.find((d) => d.id === original.department)
  const { user } = useAuth()
  const { addToast } = useNotification()
  const isAdmin = user?.role === 'admin'

  const [ticket, setTicket] = useState(original)
  const [reply, setReply] = useState('')
  const [copied, setCopied] = useState(false)

  const handleMarkProvided = (summary) => {
    setTicket((t) => ({
      ...t,
      status: 'awaiting_confirmation',
      resolution: {
        adminMarkedAt: new Date().toISOString(),
        adminMarkedBy: user?.name || t.assignedTo || 'Support',
        summary,
        studentConfirmedAt: null,
      },
      activityLog: [
        ...t.activityLog,
        {
          id: t.activityLog.length + 1,
          stage: 'communication',
          action: 'Solution provided',
          detail: summary || 'A solution has been provided. Awaiting student review.',
          user: user?.name || 'Support',
          role: user?.role === 'admin' ? 'Admin' : 'Support Officer',
          avatar: user?.avatar,
          department: dept?.name || 'Helpdesk',
          time: new Date().toISOString(),
        },
        {
          id: t.activityLog.length + 2,
          stage: 'closure',
          action: 'Awaiting student confirmation',
          detail: 'Student must confirm resolution before the ticket can close.',
          user: 'System',
          role: 'System',
          avatar: null,
          department: 'Helpdesk',
          time: new Date().toISOString(),
        },
      ],
    }))
    addToast({ title: 'Solution Provided', message: 'Student has been notified to confirm resolution.', type: 'success' })
  }

  const handleConfirm = () => {
    setTicket((t) => ({
      ...t,
      status: 'closed',
      resolution: { ...t.resolution, studentConfirmedAt: new Date().toISOString() },
      activityLog: [
        ...t.activityLog,
        {
          id: t.activityLog.length + 1,
          stage: 'closure',
          action: 'Student confirmed resolution',
          detail: 'Student verified the resolution and accepted the closure.',
          user: user?.name || 'Student',
          role: 'Student',
          avatar: user?.avatar,
          department: user?.faculty || 'Student',
          time: new Date().toISOString(),
        },
        {
          id: t.activityLog.length + 2,
          stage: 'closure',
          action: 'Ticket closed',
          detail: 'Ticket automatically closed after student confirmation.',
          user: 'System',
          role: 'System',
          avatar: null,
          department: 'Helpdesk',
          time: new Date().toISOString(),
        },
      ],
    }))
    addToast({ title: 'Ticket Closed', message: 'Thanks for confirming — this ticket is now closed.', type: 'success' })
  }

  const handleRequestMore = (note) => {
    setTicket((t) => ({
      ...t,
      status: 'in_progress',
      resolution: null,
      activityLog: [
        ...t.activityLog,
        {
          id: t.activityLog.length + 1,
          stage: 'communication',
          action: 'Student requested further assistance',
          detail: note || 'Student is not satisfied and asked for additional help.',
          user: user?.name || 'Student',
          role: 'Student',
          avatar: user?.avatar,
          department: user?.faculty || 'Student',
          time: new Date().toISOString(),
        },
      ],
    }))
    addToast({ title: 'Ticket Reopened', message: 'The department has been notified to continue working.', type: 'info' })
  }

  const handleAssignPriority = (nextPriority) => {
    if (!nextPriority || nextPriority === ticket.priority) return
    const prev = ticket.priority
    const prevLabel = PRIORITIES.find((p) => p.id === prev)?.label || 'Unassigned'
    const nextLabel = PRIORITIES.find((p) => p.id === nextPriority)?.label || nextPriority

    const rank = { unassigned: 0, low: 1, medium: 2, high: 3, urgent: 4 }
    const isEscalated = rank[nextPriority] > rank[prev]
    let action
    if (prev === 'unassigned') action = `Priority assigned: ${nextLabel}`
    else if (nextPriority === 'urgent' && isEscalated) action = `Priority escalated to ${nextLabel}`
    else if (isEscalated) action = `Priority updated from ${prevLabel} to ${nextLabel}`
    else action = `Priority downgraded from ${prevLabel} to ${nextLabel}`

    setTicket((t) => ({
      ...t,
      priority: nextPriority,
      activityLog: [
        ...t.activityLog,
        {
          id: t.activityLog.length + 1,
          stage: 'investigation',
          action,
          detail: `Assessed by ${user?.name || 'Support Staff'}.`,
          user: user?.name || 'Support Staff',
          role: user?.role === 'admin' ? 'Admin' : 'Support Officer',
          avatar: user?.avatar,
          department: dept?.name || 'Helpdesk',
          time: new Date().toISOString(),
        },
      ],
    }))
    addToast({ title: 'Priority updated', message: action, type: 'info' })
  }

  const handleReopen = () => {
    setTicket((t) => ({
      ...t,
      status: 'in_progress',
      resolution: null,
      activityLog: [
        ...t.activityLog,
        {
          id: t.activityLog.length + 1,
          stage: 'investigation',
          action: 'Ticket reopened',
          detail: isAdmin ? 'Admin reopened the ticket to continue work.' : 'Student reopened the ticket.',
          user: user?.name || 'Support',
          role: isAdmin ? 'Admin' : 'Student',
          avatar: user?.avatar,
          department: dept?.name || 'Helpdesk',
          time: new Date().toISOString(),
        },
      ],
    }))
    addToast({ title: 'Ticket Reopened', message: 'Ticket has been moved back to In Progress.', type: 'info' })
  }

  const copyTicketNumber = () => {
    navigator.clipboard?.writeText(ticket.ticketNumber || ticket.id)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const sections = [
    { id: 'info', label: 'Information' },
    { id: 'status', label: 'Status Tracker' },
    { id: 'conversation', label: 'Conversation' },
    { id: 'resolution', label: 'Resolution' },
    { id: 'attachments', label: 'Attachments' },
    { id: 'activity', label: 'Activity Log' },
    ...(isAdmin ? [{ id: 'internal', label: 'Internal Notes' }] : []),
  ]

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[
        { label: isAdmin ? 'Admin' : 'Dashboard', href: isAdmin ? '/admin' : '/dashboard' },
        { label: 'Tickets', href: isAdmin ? '/admin/tickets' : '/dashboard' },
        { label: ticket.ticketNumber || ticket.id },
      ]} />

      <div className="grid lg:grid-cols-12 gap-6">
        <aside className="hidden lg:block lg:col-span-2">
          <nav className="sticky top-24 space-y-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block px-3 py-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-primary-700 dark:hover:text-primary-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-7 space-y-6">
          <Card id="info">
            <CardBody>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300">
                      {ticket.ticketNumber || ticket.id}
                    </span>
                    <button
                      onClick={copyTicketNumber}
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-primary-600 transition-colors"
                      aria-label="Copy ticket number"
                    >
                      {copied ? <><Check className="h-3.5 w-3.5 text-emerald-500" />Copied</> : <><Copy className="h-3.5 w-3.5" />Copy</>}
                    </button>
                  </div>
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white font-display mt-2 truncate">{ticket.subject}</h1>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(ticket.tags || []).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300">#{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={ticket.status} />
                  <PriorityBadge priority={ticket.priority} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-100 dark:border-slate-800">
                <MetaRow icon={Mail} label="Student Email" value={ticket.student?.email || ticket.studentEmail} />
                <MetaRow icon={Calendar} label="Submission Date" value={new Date(ticket.createdAt).toLocaleString()} />
                <MetaRow icon={ShieldCheck} label="Department" value={dept?.name} />
                <MetaRow icon={User} label="Assigned To" value={ticket.assignedTo ? `${ticket.assignedTo}${ticket.assignedRole ? ` · ${ticket.assignedRole}` : ''}` : 'Unassigned'} />
              </div>

              <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Description</p>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{ticket.description}</p>
              </div>
            </CardBody>
          </Card>

          <Card id="status">
            <CardBody>
              <div className="flex items-center justify-between mb-4">
                <CardTitle>Status Tracker</CardTitle>
                <StatusBadge status={ticket.status} />
              </div>
              <StatusTracker ticket={ticket} />
            </CardBody>
          </Card>

          <Card id="conversation">
            <CardBody>
              <div className="flex items-center justify-between mb-4">
                <CardTitle>Conversation</CardTitle>
                <span className="text-xs text-slate-400">{ticket.messages.length} messages</span>
              </div>

              {ticket.messages.length === 0 ? (
                <EmptyState
                  icon={MessageCircle}
                  title="No messages yet"
                  description="Start the conversation with the department below — replies will appear here."
                />
              ) : (
                <div className="space-y-4">
                  {ticket.messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${msg.role === 'student' ? '' : 'flex-row-reverse'}`}
                    >
                      <Avatar src={msg.avatar} name={msg.sender} size="md" />
                      <div className={`max-w-[80%] ${msg.role === 'student' ? '' : 'text-right'}`}>
                        <div className={`flex items-center gap-2 mb-1 ${msg.role === 'student' ? '' : 'justify-end'}`}>
                          <span className="text-sm font-medium text-slate-900 dark:text-white">{msg.sender}</span>
                          <span className="text-xs text-slate-400">{new Date(msg.timestamp).toLocaleString()}</span>
                        </div>
                        <div className={`p-4 rounded-2xl text-sm text-left ${
                          msg.role === 'student'
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-tl-sm'
                            : 'bg-primary-800 text-white rounded-tr-sm'
                        }`}>
                          {msg.content}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {ticket.status !== 'closed' && (
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1 mb-2 p-1 bg-slate-50 dark:bg-slate-800 rounded-lg w-fit">
                    {[Bold, Italic, List, Link2].map((Icon, i) => (
                      <button key={i} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Formatting">
                        <Icon className="h-4 w-4 text-slate-500" />
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Type your reply..."
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 resize-none"
                  />
                  <div className="flex justify-between mt-3">
                    <button className="flex items-center gap-1 text-sm text-slate-500 hover:text-primary-600">
                      <Paperclip className="h-4 w-4" /> Attach file
                    </button>
                    <Button icon={Send} size="sm" onClick={() => { setReply(''); addToast({ title: 'Reply sent', message: 'Your message has been delivered.', type: 'success' }) }}>
                      Send Reply
                    </Button>
                  </div>
                </div>
              )}
            </CardBody>
          </Card>

          <div id="resolution">
            <ResolutionConfirmation
              status={ticket.status}
              resolution={ticket.resolution}
              role={isAdmin ? 'admin' : 'student'}
              assignedTo={ticket.assignedTo}
              onMarkProvided={handleMarkProvided}
              onReopen={handleReopen}
              onConfirm={handleConfirm}
              onRequestMore={handleRequestMore}
            />
          </div>

          <Card id="attachments">
            <CardBody>
              <div className="flex items-center justify-between mb-4">
                <CardTitle>Attachments</CardTitle>
                <span className="text-xs text-slate-400">{ticket.attachments.length} file(s)</span>
              </div>
              {ticket.attachments.length ? (
                <div className="space-y-2">
                  {ticket.attachments.map((a, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                      <div className="h-10 w-10 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
                        <File className="h-5 w-5 text-primary-600 dark:text-primary-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{a.name}</p>
                        <p className="text-xs text-slate-400">
                          {a.size}{a.uploadedBy ? ` · uploaded by ${a.uploadedBy}` : ''}{a.uploadedAt ? ` · ${new Date(a.uploadedAt).toLocaleDateString()}` : ''}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">Download</Button>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Paperclip}
                  title="No attachments"
                  description="Files attached to this ticket will appear here. Drop screenshots, PDFs or documents to give the department more context."
                />
              )}
            </CardBody>
          </Card>

          <Card id="activity">
            <CardBody>
              <div className="flex items-center justify-between mb-4">
                <CardTitle>Activity Log</CardTitle>
                <span className="text-xs text-slate-400">{ticket.activityLog.length} entries</span>
              </div>
              <ActivityTimeline entries={ticket.activityLog} />
            </CardBody>
          </Card>

          {isAdmin && (
            <Card id="internal">
              <CardBody>
                <div className="flex items-center justify-between mb-4">
                  <CardTitle>Internal Notes</CardTitle>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 uppercase tracking-wider">Admin only</span>
                </div>
                {ticket.internalNotes ? (
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 text-sm text-amber-800 dark:text-amber-300">
                    {ticket.internalNotes}
                  </div>
                ) : (
                  <EmptyState icon={Inbox} title="No internal notes" description="Private notes for staff only — these are never shown to students." />
                )}
              </CardBody>
            </Card>
          )}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardBody>
              <CardTitle className="mb-4">Student</CardTitle>
              <div className="flex items-center gap-3 mb-4">
                <Avatar src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${ticket.student?.name || 'Student'}`} name={ticket.student?.name} size="md" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{ticket.student?.name}</p>
                  <p className="text-xs text-slate-400 font-mono">{ticket.student?.id}</p>
                </div>
              </div>
              <dl className="space-y-2 text-sm">
                <SidebarRow label="Email" value={ticket.student?.email} mono />
                <SidebarRow label="Faculty" value={ticket.student?.faculty} />
                <SidebarRow label="Department" value={ticket.student?.department} />
              </dl>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <CardTitle className="mb-4">Ticket Info</CardTitle>
              <dl className="space-y-2 text-sm">
                <SidebarRow label="Ticket #" value={ticket.ticketNumber || ticket.id} mono />
                <SidebarRow label="Priority" value={<PriorityBadge priority={ticket.priority} />} />
                <SidebarRow label="Status" value={<StatusBadge status={ticket.status} />} />
                <SidebarRow label="Submitted" value={new Date(ticket.createdAt).toLocaleString()} />
                <SidebarRow label="Last Update" value={new Date(ticket.updatedAt).toLocaleString()} />
                <SidebarRow label="Est. Response" value={ticket.estimatedResponse} />
              </dl>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <CardTitle className="mb-4">Assignee</CardTitle>
              {ticket.assignedTo ? (
                <div className="flex items-center gap-3">
                  <Avatar src={ticket.assignedAvatar} name={ticket.assignedTo} size="md" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{ticket.assignedTo}</p>
                    <p className="text-xs text-slate-400">{ticket.assignedRole || dept?.name}</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-400">Unassigned — a staff member will pick this up shortly.</p>
              )}
            </CardBody>
          </Card>

          {isAdmin && (
            <Card>
              <CardBody>
                <div className="flex items-center justify-between mb-4">
                  <CardTitle>Priority Assessment</CardTitle>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 uppercase tracking-wider">Staff</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-slate-400">Current</span>
                  <PriorityBadge priority={ticket.priority} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {ASSIGNABLE_PRIORITIES.map((id) => {
                    const p = PRIORITIES.find((x) => x.id === id)
                    const active = ticket.priority === id
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleAssignPriority(id)}
                        className={cn(
                          'px-3 py-2 rounded-lg text-xs font-medium border transition-colors',
                          active
                            ? 'border-primary-800 bg-primary-50 dark:bg-primary-950/30 text-primary-800 dark:text-primary-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        )}
                      >
                        {p?.label}
                      </button>
                    )
                  })}
                </div>
                <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
                  Priority is assessed by staff based on urgency and impact. Changes are recorded in the activity log.
                </p>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function MetaRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-slate-500" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{value || '—'}</p>
      </div>
    </div>
  )
}

function SidebarRow({ label, value, mono }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-xs text-slate-400 shrink-0">{label}</dt>
      <dd className={cn('text-right text-sm font-medium text-slate-800 dark:text-slate-200 min-w-0 truncate', mono && 'font-mono text-xs')}>
        {value || '—'}
      </dd>
    </div>
  )
}

function StatusTracker({ ticket }) {
  const steps = ticket.timeline?.length ? ticket.timeline : [
    { status: 'open', label: 'Created', date: ticket.createdAt, completed: true },
    { status: 'in_progress', label: 'In Progress', date: ticket.updatedAt, completed: ticket.status !== 'open' },
    { status: 'awaiting_confirmation', label: 'Awaiting Confirmation', date: null, completed: ticket.status === 'awaiting_confirmation' || ticket.status === 'closed' },
    { status: 'closed', label: 'Closed', date: ticket.status === 'closed' ? ticket.updatedAt : null, completed: ticket.status === 'closed' },
  ]
  return (
    <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {steps.map((step, i) => (
        <li key={i} className="relative">
          <div className={cn(
            'rounded-xl border px-3 py-3 transition-colors h-full',
            step.current
              ? 'border-fuchsia-300 bg-fuchsia-50 dark:bg-fuchsia-950/40 dark:border-fuchsia-700'
              : step.completed
                ? 'border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 dark:border-emerald-800'
                : 'border-slate-200 bg-slate-50 dark:bg-slate-800/40 dark:border-slate-700'
          )}>
            <div className="flex items-center gap-2">
              <span className={cn(
                'h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0',
                step.current ? 'bg-fuchsia-500 text-white' :
                step.completed ? 'bg-emerald-500 text-white' :
                'bg-slate-200 dark:bg-slate-700 text-slate-500'
              )}>
                {step.completed && !step.current ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <p className="text-xs font-medium text-slate-900 dark:text-white truncate">{step.label}</p>
            </div>
            {step.date && (
              <p className="text-[11px] text-slate-400 mt-1.5 truncate">{new Date(step.date).toLocaleDateString()}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

