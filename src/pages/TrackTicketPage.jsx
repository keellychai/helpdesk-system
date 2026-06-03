import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, Clock, Mail, Search, Ticket } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card, { CardBody } from '../components/ui/Card'
import Input from '../components/ui/Input'
import { PriorityBadge, StatusBadge } from '../components/ui/Badge'
import ThemeToggle from '../components/ui/ThemeToggle'
import { tickets } from '../data/mockData'
import { DEPARTMENTS } from '../utils/constants'

export default function TrackTicketPage() {
  const [ticketId, setTicketId] = useState('')
  const [email, setEmail] = useState('')
  const [result, setResult] = useState(null)
  const [searched, setSearched] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    setSearched(true)
    const found = tickets.find(
      (t) => t.id.toLowerCase() === ticketId.toLowerCase() && t.studentEmail.toLowerCase() === email.toLowerCase()
    )
    setResult(found || null)
  }

  const dept = result ? DEPARTMENTS.find((d) => d.id === result.department) : null

  return (
    <div className="min-h-screen gradient-bg">
      <header className="glass border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="h-16 w-16 rounded-2xl bg-primary-800 flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-display mb-2">Track Your Ticket</h1>
          <p className="text-slate-500">Enter your ticket ID and student email to check status</p>
        </motion.div>

        <Card className="mb-8">
          <CardBody>
            <form onSubmit={handleSearch} className="space-y-4">
              <Input label="Ticket Number" icon={Ticket} placeholder="UNI-2026-000142" value={ticketId} onChange={(e) => setTicketId(e.target.value)} />
              <Input label="Student Email" type="email" icon={Mail} placeholder="you@student.university.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Button type="submit" className="w-full" icon={Search}>Track Ticket</Button>
            </form>
            <p className="text-xs text-slate-400 mt-4 text-center">
              Try: UNI-2026-000142 / sarah.mitchell@student.university.edu
            </p>
          </CardBody>
        </Card>

        {searched && !result && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <p className="text-slate-500">No ticket found. Please check your details and try again.</p>
          </motion.div>
        )}

        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <Card>
              <CardBody>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <span className="inline-block text-xs font-mono px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 mb-2">
                      {result.ticketNumber || result.id}
                    </span>
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white font-display">{result.subject}</h2>
                  </div>
                  <div className="flex gap-2">
                    <StatusBadge status={result.status} />
                    <PriorityBadge priority={result.priority} />
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-xs text-slate-400 mb-1">Department</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{dept?.name}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-xs text-slate-400 mb-1">Assigned To</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{result.assignedTo || 'Unassigned'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-xs text-slate-400 mb-1">Est. Response</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {result.estimatedResponse}
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-6 font-display">Progress Timeline</h3>
                <div className="space-y-0">
                  {(result.timeline.length ? result.timeline : [
                    { status: 'open', label: 'Ticket Created', date: result.createdAt, completed: true },
                    { status: 'in_progress', label: 'Under Review', date: result.updatedAt, completed: result.status !== 'open' },
                    { status: 'resolved', label: 'Resolved', date: null, completed: result.status === 'resolved' || result.status === 'closed' },
                  ]).map((step, i, arr) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-primary-800 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                          {step.completed ? <CheckCircle className="h-4 w-4" /> : <span className="text-xs">{i + 1}</span>}
                        </div>
                        {i < arr.length - 1 && (
                          <div className={`w-0.5 flex-1 min-h-[40px] ${step.completed ? 'bg-primary-800' : 'bg-slate-200 dark:bg-slate-700'}`} />
                        )}
                      </div>
                      <div className="pb-8">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{step.label}</p>
                        {step.date && <p className="text-xs text-slate-400">{new Date(step.date).toLocaleString()}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
