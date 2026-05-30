import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  CheckCircle,
  ChevronDown,
  Clock,
  HelpCircle,
  LogIn,
  Search,
  Shield,
  Star,
  Ticket,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import ThemeToggle from '../components/ui/ThemeToggle'
import { faqs, landingStats, testimonials } from '../data/mockData'

const iconMap = { CheckCircle, Users, Building2, Clock }

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="min-h-screen gradient-bg">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-primary-800 flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-slate-900 dark:text-white">UniDesk</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600 dark:text-slate-400">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#stats" className="hover:text-primary-600 transition-colors">Stats</a>
            <a href="#testimonials" className="hover:text-primary-600 transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-primary-600 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/login" className="hidden sm:block">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
            <Link to="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-40 left-10 h-72 w-72 bg-primary-200/30 dark:bg-primary-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-800 dark:text-primary-300 text-sm font-medium mb-6">
              <Star className="h-4 w-4" /> Trusted by 8,500+ Students
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white font-display leading-tight mb-6">
              University Student{' '}
              <span className="text-gradient">Ticketing & Support</span> System
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg">
              Submit complaints, requests, and support tickets to IT, Academic Affairs, Finance, and more — all from one beautiful, modern platform.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/dashboard/submit">
                <Button size="lg" icon={Ticket}>Submit Ticket</Button>
              </Link>
              <Link to="/track">
                <Button size="lg" variant="secondary" icon={Search}>Track Ticket</Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="ghost" icon={LogIn}>Login</Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Recent Tickets</span>
                <span className="text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 rounded-full">Live</span>
              </div>
              {[
                { id: 'TKT-0142', subject: 'LMS Portal Access', status: 'In Progress', color: 'bg-indigo-500' },
                { id: 'TKT-0138', subject: 'Transcript Request', status: 'Pending', color: 'bg-amber-500' },
                { id: 'TKT-0129', subject: 'Dorm AC Repair', status: 'Resolved', color: 'bg-emerald-500' },
              ].map((t, i) => (
                <motion.div
                  key={t.id}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/50 dark:bg-slate-800/50"
                >
                  <div className={`h-2 w-2 rounded-full ${t.color}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{t.subject}</p>
                    <p className="text-xs text-slate-400">{t.id}</p>
                  </div>
                  <span className="text-xs text-slate-500">{t.status}</span>
                </motion.div>
              ))}
            </div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass-card px-4 py-3"
            >
              <p className="text-2xl font-bold text-primary-800 dark:text-primary-300">94%</p>
              <p className="text-xs text-slate-500">Satisfaction Rate</p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center mt-16"
        >
          <ChevronDown className="h-6 w-6 text-slate-400" />
        </motion.div>
      </section>

      <section id="stats" className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {landingStats.map((stat, i) => {
            const Icon = iconMap[stat.icon]
            return (
              <motion.div key={stat.label} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center hover:shadow-lg transition-shadow">
                <Icon className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-slate-900 dark:text-white font-display">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section id="features" className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white font-display mb-4">
              Everything You Need
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              A complete ticketing solution designed for modern university workflows.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Ticket, title: 'Easy Ticket Submission', desc: 'Multi-step forms with drag-and-drop attachments and department routing.' },
              { icon: Search, title: 'Real-time Tracking', desc: 'Track your ticket status with timeline progress and estimated response times.' },
              { icon: Building2, title: '6 Departments', desc: 'IT, Academic, Finance, Student Affairs, Library, and Facilities — all unified.' },
              { icon: Clock, title: 'Fast Response', desc: 'Average response time under 5 hours with priority-based routing.' },
              { icon: Shield, title: 'Secure & Private', desc: 'Enterprise-grade security with role-based access control.' },
              { icon: Users, title: 'Student Dashboard', desc: 'Beautiful analytics, charts, and ticket management in one place.' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 hover:shadow-lg transition-all group"
              >
                <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6 text-primary-800 dark:text-primary-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 font-display">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-4 sm:px-6 bg-white/50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl font-bold text-center text-slate-900 dark:text-white font-display mb-12">
            Loved by Students
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} {...fadeUp} transition={{ delay: i * 0.1 }} className="glass-card p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl font-bold text-center text-slate-900 dark:text-white font-display mb-12">
            Frequently Asked Questions
          </motion.h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} {...fadeUp} className="glass-card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-primary-600 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-5 pb-5 text-sm text-slate-500"
                  >
                    {faq.a}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6">
        <motion.div {...fadeUp} className="max-w-4xl mx-auto text-center glass-card p-12 bg-primary-800! border-primary-700">
          <h2 className="text-3xl font-bold text-white font-display mb-4">Ready to Get Started?</h2>
          <p className="text-primary-200 mb-8">Join thousands of students using UniDesk for faster campus support.</p>
          <Link to="/register">
            <Button size="lg" variant="secondary" icon={ArrowRight}>Create Free Account</Button>
          </Link>
        </motion.div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary-800 flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-display font-bold text-slate-900 dark:text-white">UniDesk</span>
            </div>
            <p className="text-sm text-slate-500">University Student Ticketing & Support System. Built for modern campus life.</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm text-slate-500">
              <Link to="/track" className="block hover:text-primary-600">Track Ticket</Link>
              <Link to="/login" className="block hover:text-primary-600">Login</Link>
              <Link to="/register" className="block hover:text-primary-600">Register</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Departments</h4>
            <div className="space-y-2 text-sm text-slate-500">
              <p>IT Support</p>
              <p>Academic Affairs</p>
              <p>Finance & Library</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-slate-500">
              <p>support@university.edu</p>
              <p>+1 (555) 123-4567</p>
              <p>123 University Ave, Campus City</p>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 mt-8">© 2025 UniDesk University. All rights reserved.</p>
      </footer>
    </div>
  )
}
