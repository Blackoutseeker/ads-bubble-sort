import type { FC } from 'react'

interface ComparisonBracketOverlayProps {
  comparingIndices: number[]
  maxCards: number
}

const ComparisonBracketOverlay: FC<ComparisonBracketOverlayProps> = ({
  comparingIndices,
  maxCards
}) => (
  <div className="pointer-events-none absolute top-0 left-0 z-0 flex h-full w-full items-center justify-center">
    <div className="flex gap-3">
      {Array.from({ length: maxCards }).map((_, index) => (
        <div
          key={`bracket-slot-${index}`}
          className="relative flex h-28 w-16 flex-col items-center justify-end sm:w-20"
        >
          {comparingIndices.length === 2 && comparingIndices[0] === index && (
            <div className="absolute top-full left-1/2 mt-1 flex h-4 w-[calc(100%+0.75rem)] justify-center rounded-b-md border-r-2 border-b-2 border-l-2 border-amber-400">
              <span className="absolute top-full mt-1 animate-bounce text-[10px] font-bold tracking-wider whitespace-nowrap text-amber-400 uppercase">
                Comparando
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
)

export default ComparisonBracketOverlay
