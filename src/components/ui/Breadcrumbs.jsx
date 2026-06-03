import { ChevronRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm">
      <Link to="/" className="text-slate-400 hover:text-primary-600 transition-colors">
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight className="h-4 w-4 text-slate-300" />
          {item.href ? (
            <Link to={item.href} className="text-slate-500 hover:text-primary-600 transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className={cn('font-medium', i === items.length - 1 ? 'text-slate-900 dark:text-white' : 'text-slate-500')}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
