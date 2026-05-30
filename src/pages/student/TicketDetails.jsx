import { motion } from 'framer-motion'
import {
  Bold,
  CheckCircle,
  File,
  Italic,
  Link2,
  List,
  Paperclip,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody, CardHeader, CardTitle } from '../../components/ui/Card'
import Tabs from '../../components/ui/Tabs'
import Avatar from '../../components/ui/Avatar'
import { tickets } from '../../data/mockData'
import { DEPARTMENTS } from '../../utils/constants'

export default function TicketDetails() {
  const { id } = useParams()
  const ticket = tickets.find((t) => t.id === id) || tickets[0]
  const dept = DEPARTMENTS.find((d) => d.id === ticket.department)
  const [reply, setReply] = useState('')
  const [activeTab, setActiveTab] = useState('conversation')

  const tabs = [
    { id: 'conversation', label: 'Conversation' },
    { id: 'attachments', label: 'Attachments' },
    { id: 'activity', label: 'Activity Log' },
  ]

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Tickets', href: '/dashboard' },
        { label: ticket.id },
      ]} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardBody>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-400 font-mono">{ticket.id}</p>
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white font-display mt-1">{ticket.subject}</h1>
                </div>
                <div className="flex gap-2">
                  <StatusBadge status={ticket.status} />
                  <PriorityBadge priority={ticket.priority} />
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{ticket.description}</p>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
            </CardHeader>
            <CardBody>
              {activeTab === 'conversation' && (
                <div className="space-y-4">
                  {(ticket.messages.length ? ticket.messages : [
                    { id: 1, sender: 'System', role: 'admin', content: 'No messages yet. Start the conversation below.', timestamp: new Date().toISOString(), avatar: null },
                  ]).map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${msg.role === 'student' ? '' : 'flex-row-reverse'}`}
                    >
                      <Avatar src={msg.avatar} name={msg.sender} size="md" />
                      <div className={`max-w-[80%] ${msg.role === 'student' ? '' : 'text-right'}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-slate-900 dark:text-white">{msg.sender}</span>
                          <span className="text-xs text-slate-400">{new Date(msg.timestamp).toLocaleString()}</span>
                        </div>
                        <div className={`p-4 rounded-2xl text-sm ${
                          msg.role === 'student'
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-tl-sm'
                            : 'bg-primary-800 text-white rounded-tr-sm'
                        }`}>
                          {msg.content}
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1 mb-2 p-1 bg-slate-50 dark:bg-slate-800 rounded-lg w-fit">
                      {[Bold, Italic, List, Link2].map((Icon, i) => (
                        <button key={i} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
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
                      <Button icon={Send} size="sm">Send Reply</Button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'attachments' && (
                <div className="space-y-3">
                  {(ticket.attachments.length ? ticket.attachments : []).map((a, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                      <File className="h-5 w-5 text-primary-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{a.name}</p>
                        <p className="text-xs text-slate-400">{a.size}</p>
                      </div>
                      <Button variant="ghost" size="sm">Download</Button>
                    </div>
                  ))}
                  {!ticket.attachments.length && <p className="text-sm text-slate-400 text-center py-8">No attachments</p>}
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="space-y-4">
                  {(ticket.activityLog.length ? ticket.activityLog : [
                    { action: 'Ticket created', user: 'Sarah Mitchell', time: ticket.createdAt },
                  ]).map((log, i) => (
                    <div key={i} className="flex gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary-600 mt-2 shrink-0" />
                      <div>
                        <p className="text-slate-700 dark:text-slate-300">{log.action}</p>
                        <p className="text-xs text-slate-400">{log.user} · {new Date(log.time).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardBody>
              <CardTitle className="mb-4">Ticket Info</CardTitle>
              <dl className="space-y-3 text-sm">
                <div><dt className="text-slate-400">Department</dt><dd className="font-medium text-slate-900 dark:text-white">{dept?.name}</dd></div>
                <div><dt className="text-slate-400">Assigned To</dt><dd className="font-medium text-slate-900 dark:text-white">{ticket.assignedTo || 'Unassigned'}</dd></div>
                <div><dt className="text-slate-400">Created</dt><dd className="font-medium text-slate-900 dark:text-white">{new Date(ticket.createdAt).toLocaleString()}</dd></div>
                <div><dt className="text-slate-400">Est. Response</dt><dd className="font-medium text-slate-900 dark:text-white">{ticket.estimatedResponse}</dd></div>
              </dl>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <CardTitle className="mb-4">Status Timeline</CardTitle>
              <div className="space-y-0">
                {(ticket.timeline.length ? ticket.timeline : [
                  { status: 'open', label: 'Created', date: ticket.createdAt, completed: true },
                  { status: 'in_progress', label: 'In Progress', date: ticket.updatedAt, completed: true },
                  { status: 'resolved', label: 'Resolved', date: null, completed: false },
                ]).map((step, i, arr) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`h-7 w-7 rounded-full flex items-center justify-center ${step.completed ? 'bg-primary-800 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                        {step.completed && <CheckCircle className="h-3.5 w-3.5" />}
                      </div>
                      {i < arr.length - 1 && <div className={`w-0.5 flex-1 min-h-[24px] ${step.completed ? 'bg-primary-800' : 'bg-slate-200'}`} />}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{step.label}</p>
                      {step.date && <p className="text-xs text-slate-400">{new Date(step.date).toLocaleString()}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <CardTitle className="mb-3">Internal Notes</CardTitle>
              <p className="text-xs text-slate-400 italic">Admin-only notes are not visible to students in production.</p>
              <div className="mt-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 text-sm text-amber-800 dark:text-amber-300">
                Student verified via portal login. Priority escalated.
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
