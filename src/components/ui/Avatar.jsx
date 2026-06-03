import { cn } from '../../utils/cn'

export default function Avatar({ src, name, size = 'md', className }) {
  const sizes = {
    xs: 'h-6 w-6 text-[10px] ring-1',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  }

  const initials = name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className={cn(
        'relative rounded-full overflow-hidden bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center font-medium text-primary-800 dark:text-primary-300 ring-2 ring-white dark:ring-slate-800',
        sizes[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={name || 'Avatar'} className="h-full w-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  )
}
