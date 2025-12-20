import type { FC } from 'react'
import { AlertCircle } from 'lucide-react'

interface StatusPanelProps {
  sorting: boolean
  message: string
}

const StatusPanel: FC<StatusPanelProps> = ({ sorting, message }) => (
  <div className="mb-8 flex min-h-12.5 items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-6 py-3">
    {sorting ? (
      <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div>
    ) : (
      <AlertCircle size={16} className="text-slate-400" />
    )}
    <span className="text-sm font-medium text-slate-300 sm:text-base">
      {message}
    </span>
  </div>
)

export default StatusPanel
