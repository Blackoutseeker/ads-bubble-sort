import type { FC, FormEvent } from 'react'
import { Plus } from 'lucide-react'

interface InputFormProps {
  inputValue: string
  setInputValue: (value: string) => void
  handleAddNumber: (event: FormEvent) => void
  sorting: boolean
  isFull: boolean
}

const InputForm: FC<InputFormProps> = ({
  inputValue,
  setInputValue,
  handleAddNumber,
  sorting,
  isFull
}) => (
  <div className="mb-10 flex w-full max-w-md gap-2">
    <form onSubmit={handleAddNumber} className="flex w-full gap-2">
      <input
        type="number"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        placeholder="Digite um número (0-99)"
        className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-center text-xl transition-colors focus:border-blue-500 focus:outline-none"
        disabled={sorting || isFull}
      />
      <button
        type="submit"
        disabled={sorting || isFull || !inputValue}
        className="flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Plus size={24} />
      </button>
    </form>
  </div>
)

export default InputForm
