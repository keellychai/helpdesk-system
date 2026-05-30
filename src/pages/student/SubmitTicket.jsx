import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Tag } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Button from '../../components/ui/Button'
import Card, { CardBody } from '../../components/ui/Card'
import FileUpload from '../../components/ui/FileUpload'
import Input, { Select, Textarea } from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Stepper from '../../components/ui/Stepper'
import { useNotification } from '../../context/NotificationContext'
import { DEPARTMENTS, PRIORITIES } from '../../utils/constants'

const steps = [
  { id: 'details', label: 'Details' },
  { id: 'description', label: 'Description' },
  { id: 'attachments', label: 'Attachments' },
  { id: 'review', label: 'Review' },
]

export default function SubmitTicket() {
  const [step, setStep] = useState(0)
  const [files, setFiles] = useState([])
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [successOpen, setSuccessOpen] = useState(false)
  const [form, setForm] = useState({
    title: '', department: '', priority: 'medium', description: '',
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

  const handleSubmit = () => {
    setSuccessOpen(true)
    addToast({ title: 'Ticket Submitted', message: 'Your ticket TKT-2025-0150 has been created.', type: 'success' })
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Submit Ticket' }]} />
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">Submit New Ticket</h1>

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
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Priority</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PRIORITIES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setForm({ ...form, priority: p.id })}
                        className={`px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                          form.priority === p.id
                            ? 'border-primary-800 bg-primary-50 dark:bg-primary-950/30 text-primary-800'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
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
              <div className="space-y-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <h3 className="font-semibold text-slate-900 dark:text-white">Review Your Ticket</h3>
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div><span className="text-slate-400">Title:</span> <span className="text-slate-900 dark:text-white ml-2">{form.title || '—'}</span></div>
                  <div><span className="text-slate-400">Department:</span> <span className="text-slate-900 dark:text-white ml-2">{DEPARTMENTS.find((d) => d.id === form.department)?.name || '—'}</span></div>
                  <div><span className="text-slate-400">Priority:</span> <span className="text-slate-900 dark:text-white ml-2 capitalize">{form.priority}</span></div>
                  <div><span className="text-slate-400">Attachments:</span> <span className="text-slate-900 dark:text-white ml-2">{files.length} file(s)</span></div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{form.description || 'No description provided.'}</p>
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

      <Modal open={successOpen} onClose={() => { setSuccessOpen(false); navigate('/dashboard') }} title="Ticket Submitted!" size="sm">
        <div className="text-center py-4">
          <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-emerald-600" />
          </div>
          <p className="text-sm text-slate-500 mb-2">Your ticket has been created successfully.</p>
          <p className="text-lg font-bold text-primary-800 dark:text-primary-300 font-mono">TKT-2025-0150</p>
          <Button className="mt-6 w-full" onClick={() => { setSuccessOpen(false); navigate('/dashboard') }}>
            Go to Dashboard
          </Button>
        </div>
      </Modal>
    </div>
  )
}
