'use client'

import type { FC, FormEvent } from 'react'
import { useState } from 'react'
import Header from '../Header'
import InputForm from '../InputForm'
import SortCard from '../SortCard'
import ComparisonBracketOverlay from '../ComparisonBracketOverlay'
import StatusPanel from '../StatusPanel'
import ControlPanel from '../ControlPanel'

const BubbleSortVisualizer: FC = () => {
  const MAX_CARDS = 7
  const [numbers, setNumbers] = useState<number[]>([])
  const [inputValue, setInputValue] = useState<string>('')
  const [sorting, setSorting] = useState<boolean>(false)

  const [comparingIndices, setComparingIndices] = useState<number[]>([])
  const [swappingIndices, setSwappingIndices] = useState<number[]>([])
  const [sortedIndices, setSortedIndices] = useState<number[]>([])
  const [message, setMessage] = useState<string>(
    'Adicione números para começar'
  )

  const handleAddNumber = (event: FormEvent) => {
    event.preventDefault()
    if (sorting) return

    if (numbers.length >= MAX_CARDS) {
      setMessage('Máximo de 7 cards atingido!')
      return
    }

    const num = parseInt(inputValue)
    if (!isNaN(num)) {
      setNumbers([...numbers, num])
      setInputValue('')
      setMessage('Número adicionado.')
      if (sortedIndices.length > 0) {
        setSortedIndices([])
        setComparingIndices([])
      }
    }
  }

  const handleReset = () => {
    setNumbers([])
    setInputValue('')
    setSorting(false)
    setComparingIndices([])
    setSwappingIndices([])
    setSortedIndices([])
    setMessage('Reiniciado. Adicione novos números.')
  }

  const sleep = (milliseconds: number) =>
    new Promise(resolve => setTimeout(resolve, milliseconds))

  const startBubbleSort = async () => {
    if (numbers.length < 2) {
      setMessage('Adicione pelo menos 2 números.')
      return
    }

    setSorting(true)
    setMessage('Iniciando ordenação...')

    const arr = [...numbers]
    const len = arr.length
    const newSortedIndices = []

    for (let i = 0; i < len; i++) {
      for (let j = len - 1; j > i; j--) {
        setComparingIndices([j - 1, j])
        setMessage(`Comparando ${arr[j - 1]} e ${arr[j]}`)
        await sleep(1600)

        if (arr[j] < arr[j - 1]) {
          setMessage(`Troca: ${arr[j]} é menor que ${arr[j - 1]}`)
          setSwappingIndices([j - 1, j])
          await sleep(300)

          const temp = arr[j]
          arr[j] = arr[j - 1]
          arr[j - 1] = temp
          setNumbers([...arr])

          await sleep(700)

          await sleep(1000)
          setSwappingIndices([])
        }
      }

      newSortedIndices.push(i)
      setSortedIndices([...newSortedIndices])
      setComparingIndices([])
    }

    const finalSorted = Array.from({ length: len }, (_, k) => k)
    setSortedIndices(finalSorted)
    setSorting(false)
    setMessage('Ordenação concluída!')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 font-sans text-white">
      <Header />

      <InputForm
        inputValue={inputValue}
        setInputValue={setInputValue}
        handleAddNumber={handleAddNumber}
        sorting={sorting}
        isFull={numbers.length >= MAX_CARDS}
      />

      <div className="relative mb-8 flex h-64 w-full max-w-4xl flex-col items-center justify-center">
        <div className="relative z-10 flex gap-3">
          {Array.from({ length: MAX_CARDS }).map((_, index) => (
            <SortCard
              key={index}
              index={index}
              value={numbers[index]}
              hasNumber={index < numbers.length}
              isComparing={comparingIndices.includes(index)}
              isSwapping={swappingIndices.includes(index)}
              isSorted={sortedIndices.includes(index)}
            />
          ))}
        </div>

        <ComparisonBracketOverlay
          comparingIndices={comparingIndices}
          maxCards={MAX_CARDS}
        />
      </div>

      <StatusPanel sorting={sorting} message={message} />

      <ControlPanel
        onSort={startBubbleSort}
        onReset={handleReset}
        sorting={sorting}
        hasEnoughNumbers={numbers.length >= 2}
        hasNumbers={numbers.length > 0}
      />

      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  )
}

export default BubbleSortVisualizer
