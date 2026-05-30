import Modal from './Modal'

const shortcuts = [
  { keys: ['Ctrl', 'K'], description: 'Open command palette' },
  { keys: ['Ctrl', '/'], description: 'Show keyboard shortcuts' },
  { keys: ['Ctrl', 'N'], description: 'New ticket' },
  { keys: ['Esc'], description: 'Close modal / palette' },
  { keys: ['G', 'D'], description: 'Go to dashboard' },
  { keys: ['G', 'S'], description: 'Go to settings' },
]

export default function KeyboardShortcuts({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Keyboard Shortcuts" size="md">
      <div className="space-y-3">
        {shortcuts.map((s, i) => (
          <div key={i} className="flex items-center justify-between py-2">
            <span className="text-sm text-slate-600 dark:text-slate-400">{s.description}</span>
            <div className="flex items-center gap-1">
              {s.keys.map((key, j) => (
                <span key={j}>
                  <kbd className="px-2 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700">
                    {key}
                  </kbd>
                  {j < s.keys.length - 1 && <span className="text-slate-300 mx-0.5">+</span>}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  )
}
