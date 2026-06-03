import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Shield } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle'

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen gradient-bg flex">
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-12">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <Link to="/" className="flex items-center gap-2 mb-8">
          <div className="h-10 w-10 rounded-xl bg-primary-800 flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-slate-900 dark:text-white">UniDesk</span>
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display mb-2">{title}</h1>
          {subtitle && <p className="text-slate-500 dark:text-slate-400 mb-8">{subtitle}</p>}
          {children}
        </motion.div>
      </div>

      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-primary-800">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 via-primary-900 to-indigo-950" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-primary-500/20 blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold font-display mb-4">
              Your Campus Support,<br />Simplified.
            </h2>
            <p className="text-primary-200 text-lg max-w-md">
              Submit tickets, track requests, and connect with university departments — all in one modern platform.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-4">
              {['6 Departments', '24/7 Tracking', '< 5hr Response', 'Secure & Private'].map((item) => (
                <div key={item} className="glass rounded-xl px-4 py-3 text-sm font-medium">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
