import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle, Info, X, XCircle } from 'lucide-react'
import { useNotification } from '../../context/NotificationContext'
import { cn } from '../../utils/cn'

const icons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertCircle,
  info: Info,
}

const styles = {
  success: 'border-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 dark:border-emerald-800',
  error: 'border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-800',
  warning: 'border-amber-200 bg-amber-50 dark:bg-amber-950/50 dark:border-amber-800',
  info: 'border-blue-200 bg-blue-50 dark:bg-blue-950/50 dark:border-blue-800',
}

const iconColors = {
  success: 'text-emerald-500',
  error: 'text-red-500',
  warning: 'text-amber-500',
  info: 'text-blue-500',
}

export default function ToastContainer() {
  const { toasts, removeToast } = useNotification()

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = icons[toast.type] || Info
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              className={cn(
                'pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-sm',
                styles[toast.type] || styles.info
              )}
            >
              <Icon className={cn('h-5 w-5 shrink-0 mt-0.5', iconColors[toast.type])} />
              <div className="flex-1 min-w-0">
                {toast.title && <p className="text-sm font-semibold text-slate-900 dark:text-white">{toast.title}</p>}
                {toast.message && <p className="text-sm text-slate-600 dark:text-slate-400">{toast.message}</p>}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
