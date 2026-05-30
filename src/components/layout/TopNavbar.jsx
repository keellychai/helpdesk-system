import { Bell, Menu, Search } from 'lucide-react'
import { useState } from 'react'
import CommandPalette from '../ui/CommandPalette'
import KeyboardShortcuts from '../ui/KeyboardShortcuts'
import ThemeToggle from '../ui/ThemeToggle'
import NotificationDropdown from '../notifications/NotificationDropdown'

export default function TopNavbar({ onMenuClick, title, breadcrumbs }) {
  const [commandOpen, setCommandOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-30 glass border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center gap-4 px-4 lg:px-6 h-16">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex-1 min-w-0">
            {title && <h1 className="text-lg font-semibold text-slate-900 dark:text-white font-display truncate">{title}</h1>}
            {breadcrumbs}
          </div>

          <button
            onClick={() => setCommandOpen(true)}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Search className="h-4 w-4" />
            <span>Search...</span>
            <kbd className="ml-4 px-1.5 py-0.5 text-xs bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-slate-600">⌘K</kbd>
          </button>

          <button
            onClick={() => setShortcutsOpen(true)}
            className="hidden md:block text-xs text-slate-400 hover:text-slate-600 px-2"
          >
            ?
          </button>

          <ThemeToggle />
          <NotificationDropdown />

          <button
            onClick={() => setCommandOpen(true)}
            className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>
      </header>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      <KeyboardShortcuts open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </>
  )
}
