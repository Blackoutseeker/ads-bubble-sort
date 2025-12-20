import type { FC } from 'react'
import { Play, RotateCcw } from 'lucide-react'

interface ControlPanelProps {
  onSort: () => void
  onReset: () => void
  sorting: boolean
  hasEnoughNumbers: boolean
  hasNumbers: boolean
}

const ControlPanel: FC<ControlPanelProps> = ({
  onSort,
  onReset,
  sorting,
  hasEnoughNumbers,
  hasNumbers
}) => (
  <div className="flex gap-4">
    <button
      onClick={onSort}
      disabled={sorting || !hasEnoughNumbers}
      className={`flex transform items-center gap-2 rounded-lg px-8 py-3 font-bold shadow-lg transition-all hover:scale-105 active:scale-95 ${
        sorting || !hasEnoughNumbers
          ? 'cursor-not-allowed bg-slate-700 text-slate-500'
          : 'bg-green-500 text-white shadow-green-500/20 hover:bg-green-600'
      } `}
    >
      <Play size={20} fill="currentColor" />
      ORDENAR
    </button>

    <button
      onClick={onReset}
      disabled={sorting && hasNumbers}
      className="flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-700 px-6 py-3 font-semibold text-slate-300 transition-all hover:border-slate-500 hover:bg-slate-600"
    >
      <RotateCcw size={20} />
      Resetar
    </button>
  </div>
)

export default ControlPanel
