import type { FC } from 'react'

const Header: FC = () => (
  <div className="mb-8 text-center">
    <h1 className="to-accent-blue mb-2 bg-linear-to-r from-white bg-clip-text text-4xl font-bold text-transparent">
      Bubble Sort
    </h1>
    <p className="text-sm text-slate-400">
      Ordenação da direita para a esquerda
    </p>
  </div>
)

export default Header
