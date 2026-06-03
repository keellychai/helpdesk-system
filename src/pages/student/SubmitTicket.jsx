import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  GraduationCap,
  IdCard,
  Info,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Tag,
  User,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Avatar from '../../components/ui/Avatar'
import { PriorityBadge } from '../../components/ui/Badge'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import FileUpload from '../../components/ui/FileUpload'
import Input, { Select, Textarea } from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Stepper from '../../components/ui/Stepper'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { currentUser } from '../../data/mockData'
import { DEPARTMENTS, TICKET_NUMBER_PREFIX } from '../../utils/constants'
import { cn } from '../../utils/cn'

const steps = [
  { id: 'details', label: 'Details' },
  { id: 'description', label: 'Description' },
  { id: 'attachments', label: 'Attachments' },
  { id: 'review', label: 'Review' },
]

function generateTicketNumber() {
  const n = Math.floor(100 + Math.random() * 900000)
  return `${TICKET_NUMBER_PREFIX}-${String(n).padStart(6, '0')}`
}

export default function SubmitTicket() {
  const { user } = useAuth()
  const student = user?.role === 'student' ? user : currentUser

  const [step, setStep] = useState(0)
  const [files, setFiles] = useState([])
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [successOpen, setSuccessOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [ticketNumber, setTicketNumber] = useState('')
  const [form, setForm] = useState({
    title: '', department: '', priority: 'unassigned', description: '',
  })
  const { addToast } = useNotification()
  const navigate = useNavigate()

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const addTag = () => {
    if (tagInput.trim() && tags.length < 5) {
      setTags([...tags, tagInput.trim()])
      setTagInput('')
    }
  }

  const departmentName = useMemo(
    () => DEPARTMENTS.find((d) => d.id === form.department)?.name || '—',
    [form.department]
  )

  const submissionDate = useMemo(() => new Date().toLocaleString(), [])

  const handleSubmit = () => {
    const number = generateTicketNumber()
    setTicketNumber(number)
    setSuccessOpen(true)
    addToast({ title: 'Ticket Submitted', message: `Your ticket ${number} has been created.`, type: 'success' })
  }

  const copyNumber = () => {
    navigator.clipboard?.writeText(ticketNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const previewNumber = ticketNumber || 'UNI-2026-XXXXXX'

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Submit Ticket' }]} />
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">Submit New Ticket</h1>
        <p className="text-sm text-slate-500 mt-1">Tell us what you need help with — we&apos;ll route it to the right department.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardBody>
              <div className="flex items-center justify-between mb-4">
                <CardTitle>Student Information</CardTitle>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 uppercase tracking-wider">Auto-filled</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-primary-50 to-white dark:from-primary-950/30 dark:to-slate-900 border border-primary-100 dark:border-primary-900/40">
                <Avatar src={student.avatar} name={student.name} size="lg" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{student.name}</p>
                  <p className="text-xs text-slate-500 font-mono truncate">{student.studentId || student.id}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                <ReadOnlyField icon={User} label="Student Name" value={student.name} />
                <ReadOnlyField icon={IdCard} label="Student ID" value={student.studentId || student.id} />
                <ReadOnlyField icon={Mail} label="Student Email" value={student.email} />
                <ReadOnlyField icon={GraduationCap} label="Faculty" value={student.faculty} />
                <ReadOnlyField icon={ShieldCheck} label="Department" value={student.department} />
                <ReadOnlyField icon={Calendar} label="Submission Date" value={submissionDate} />
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="space-y-8">
              <Stepper steps={steps} currentStep={step} />

              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                {step === 0 && (
                  <div className="space-y-4">
                    <Input label="Ticket Title" placeholder="Brief description of your issue" value={form.title} onChange={update('title')} />
                    <Select
                      label="Department / Category"
                      value={form.department}
                      onChange={update('department')}
                      options={[{ value: '', label: 'Select department' }, ...DEPARTMENTS.map((d) => ({ value: d.id, label: d.name }))]}
                    />
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Priority</label>
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-400">
                          <Lock className="h-3 w-3" /> Read-only
                        </span>
                      </div>
                      <div
                        aria-disabled="true"
                        aria-describedby="priority-helper"
                        className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 opacity-90 cursor-not-allowed select-none"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="h-8 w-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                            <Lock className="h-4 w-4 text-slate-400" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 truncate">Assigned by Support Staff</p>
                            <p className="text-xs text-slate-400">Default: Awaiting Assessment</p>
                          </div>
                        </div>
                        <PriorityBadge priority="unassigned" />
                      </div>
                      <p id="priority-helper" className="mt-2 flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-slate-400" />
                        Ticket priority is determined by the assigned department after reviewing your request.
                      </p>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <Textarea
                      label="Description"
                      placeholder="Provide detailed information about your issue..."
                      rows={6}
                      maxLength={2000}
                      value={form.description}
                      onChange={update('description')}
                    />
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tags</label>
                      <div className="flex gap-2">
                        <input
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                          placeholder="Add a tag"
                          className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        />
                        <Button type="button" variant="secondary" onClick={addTag} icon={Tag}>Add</Button>
                      </div>
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {tags.map((t) => (
                            <span key={t} className="px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-800 dark:text-primary-300 text-xs font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {step === 2 && <FileUpload files={files} onChange={setFiles} />}

                {step === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Review Your Ticket</h3>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                      <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-slate-500">Submission preview</span>
                        <span className="text-[11px] text-slate-400 font-mono">{previewNumber}</span>
                      </div>
                      <div className="p-4 space-y-3 text-sm">
                        <Row label="Title" value={form.title || '—'} />
                        <Row label="Department" value={departmentName} />
                        <Row label="Priority" value={<PriorityBadge priority={form.priority} />} />
                        <Row label="Attachments" value={`${files.length} file(s)`} />
                        <Row label="Tags" value={tags.length ? tags.join(', ') : '—'} />
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                          <p className="text-xs text-slate-400 mb-1">Description</p>
                          <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">{form.description || 'No description provided.'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>

              <div className="flex justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                {step > 0 ? (
                  <Button variant="ghost" onClick={() => setStep(step - 1)} icon={ArrowLeft}>Back</Button>
                ) : (
                  <Link to="/dashboard"><Button variant="ghost" icon={ArrowLeft}>Cancel</Button></Link>
                )}
                {step < steps.length - 1 ? (
                  <Button onClick={() => setStep(step + 1)} icon={ArrowRight}>Continue</Button>
                ) : (
                  <Button onClick={handleSubmit} icon={Check}>Submit Ticket</Button>
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card className="sticky top-24">
            <CardBody>
              <div className="flex items-center justify-between mb-4">
                <CardTitle>Live Preview</CardTitle>
                <span className="inline-flex items-center gap-1 text-xs text-primary-700 dark:text-primary-300">
                  <Sparkles className="h-3.5 w-3.5" /> Auto-generated
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/60">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300">
                    {previewNumber}
                  </span>
                  <PriorityBadge priority={form.priority} />
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2 min-h-[2.5em]">
                  {form.title || 'Untitled ticket'}
                </p>
                <div className="mt-3 space-y-1.5 text-xs">
                  <PreviewRow label="Department" value={departmentName} />
                  <PreviewRow label="Student" value={student.name} />
                  <PreviewRow label="Email" value={student.email} mono />
                  <PreviewRow label="Submitted" value={submissionDate} />
                </div>
                {form.description && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 line-clamp-4 leading-relaxed">
                    {form.description}
                  </p>
                )}
              </div>

              <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 leading-relaxed">
                <p className="font-medium text-slate-700 dark:text-slate-300 mb-1">What happens next?</p>
                We&apos;ll route your ticket to {departmentName !== '—' ? departmentName : 'the right team'} and notify you when a staff member is assigned. You&apos;ll be asked to confirm the resolution before the ticket closes.
              </div>
            </CardBody>
          </Card>
        </aside>
      </div>

      <Modal open={successOpen} onClose={() => { setSuccessOpen(false); navigate('/dashboard') }} title="Ticket Submitted!" size="sm">
        <div className="text-center py-2">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4"
          >
            <Check className="h-8 w-8 text-emerald-600" />
          </motion.div>
          <p className="text-sm text-slate-500 mb-3">Your ticket has been created successfully.</p>
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800">
            <span className="text-lg font-bold text-primary-800 dark:text-primary-300 font-mono">{ticketNumber}</span>
            <button onClick={copyNumber} className="inline-flex items-center gap-1 text-xs text-primary-700 dark:text-primary-300 hover:opacity-80">
              {copied ? <><Check className="h-3.5 w-3.5 text-emerald-500" />Copied</> : <><Copy className="h-3.5 w-3.5" />Copy</>}
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-3">Save this number — you can use it to track your ticket without logging in.</p>
          <Button className="mt-6 w-full" onClick={() => { setSuccessOpen(false); navigate('/dashboard') }}>
            Go to Dashboard
          </Button>
        </div>
      </Modal>
    </div>
  )
}

function ReadOnlyField({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="h-8 w-8 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-slate-500" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-wider text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{value || '—'}</p>
      </div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-slate-400">{label}</span>
      <span className={cn('text-sm font-medium text-slate-800 dark:text-slate-200 text-right truncate')}>{value}</span>
    </div>
  )
}

function PreviewRow({ label, value, mono }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-slate-400 shrink-0">{label}</span>
      <span className={cn('text-slate-700 dark:text-slate-300 text-right truncate min-w-0', mono && 'font-mono text-[11px]')}>{value || '—'}</span>
    </div>
  )
}
