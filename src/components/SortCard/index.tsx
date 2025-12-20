import type { FC, CSSProperties } from 'react'

interface SortCardProps {
  value: number
  index: number
  hasNumber: boolean
  isComparing: boolean
  isSwapping: boolean
  isSorted: boolean
}

const SortCard: FC<SortCardProps> = ({
  value,
  index,
  hasNumber,
  isComparing,
  isSwapping,
  isSorted
}) => {
  let bgColor = 'bg-slate-800 border-slate-700'
  let textColor = 'text-slate-600'

  if (hasNumber) {
    textColor = 'text-white'
    if (isSorted) {
      bgColor =
        'bg-green-500 border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.5)]'
      textColor = 'text-black'
    } else if (isSwapping) {
      bgColor =
        'bg-rose-500 border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)]'
    } else if (isComparing) {
      bgColor =
        'bg-amber-400 border-amber-300 text-slate-900 scale-105 shadow-[0_0_15px_rgba(251,191,36,0.5)]'
      textColor = 'text-black'
    } else bgColor = 'bg-slate-700 border-slate-600'
  }
  const containerStyle = {
    perspective: '1000px'
  }

  const innerStyle: CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '100%',
    textAlign: 'center',
    transition: 'transform 0.6s',
    transformStyle: 'preserve-3d',
    transform: isSwapping ? 'rotateY(180deg)' : 'rotateY(0deg)'
  }

  const faceStyle = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    borderWidth: '2px',
    borderRadius: '0.75rem',
    fontSize: '1.875rem',
    fontWeight: 'bold'
  }

  const frontFaceStyle = {
    ...faceStyle,
    transform: 'rotateY(0deg)',
    zIndex: 2
  }

  const backFaceStyle = {
    ...faceStyle,
    transform: 'rotateY(180deg)'
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="h-24 w-16 sm:h-28 sm:w-20" style={containerStyle}>
        <div style={innerStyle}>
          <div
            className={`${bgColor} ${textColor} ${!hasNumber ? 'border-dashed opacity-30' : 'opacity-100'}`}
            style={frontFaceStyle as CSSProperties}
          >
            {hasNumber ? value : ''}
          </div>

          <div
            className={`${bgColor} ${textColor} ${!hasNumber ? 'border-dashed opacity-30' : 'opacity-100'}`}
            style={backFaceStyle as CSSProperties}
          >
            {hasNumber ? value : ''}
          </div>
        </div>
      </div>

      <span className="font-mono text-xs text-gray-400">#{index}</span>
    </div>
  )
}

export default SortCard
