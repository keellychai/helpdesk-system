import { Check } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Stepper({ steps, currentStep }) {
  return (
    <div className="flex items-center justify-between w-full">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep
        return (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300',
                  isCompleted && 'bg-primary-800 text-white',
                  isCurrent && 'bg-primary-800 text-white ring-4 ring-primary-200 dark:ring-primary-900',
                  !isCompleted && !isCurrent && 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                )}
              >
                {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
              </div>
              <span
                className={cn(
                  'mt-2 text-xs font-medium hidden sm:block',
                  isCurrent ? 'text-primary-800 dark:text-primary-300' : 'text-slate-400'
                )}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'flex-1 h-0.5 mx-2 sm:mx-4 transition-colors',
                  isCompleted ? 'bg-primary-800' : 'bg-slate-200 dark:bg-slate-700'
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
