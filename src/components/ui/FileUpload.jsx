import { motion } from 'framer-motion'
import { File, Upload, X } from 'lucide-react'
import { useCallback, useState } from 'react'
import { cn } from '../../utils/cn'

export default function FileUpload({ files = [], onChange, maxFiles = 5 }) {
  const [dragging, setDragging] = useState(false)

  const handleFiles = useCallback(
    (fileList) => {
      const newFiles = Array.from(fileList).slice(0, maxFiles - files.length).map((f) => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(0)} KB`,
        file: f,
      }))
      onChange([...files, ...newFiles])
    },
    [files, maxFiles, onChange]
  )

  const removeFile = (index) => {
    onChange(files.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-4">
      <motion.div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          handleFiles(e.dataTransfer.files)
        }}
        animate={{ scale: dragging ? 1.02 : 1 }}
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer',
          dragging
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30'
            : 'border-slate-200 dark:border-slate-700 hover:border-primary-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
        )}
      >
        <input
          type="file"
          multiple
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={(e) => handleFiles(e.target.files)}
          accept="image/*,.pdf,.doc,.docx"
        />
        <Upload className="h-10 w-10 text-slate-400 mx-auto mb-3" />
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Drag & drop files here, or click to browse
        </p>
        <p className="text-xs text-slate-400 mt-1">PNG, JPG, PDF up to 10MB</p>
      </motion.div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700"
            >
              <File className="h-5 w-5 text-primary-600 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">{f.name}</p>
                <p className="text-xs text-slate-400">{f.size}</p>
              </div>
              <button
                type="button"
                onClick={() => removeFile(i)}
                className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
