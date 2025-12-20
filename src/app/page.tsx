import type { NextPage } from 'next'
import BubbleSortVisualizer from '../components/BubbleSortVisualizer'

const Home: NextPage = async () => {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center">
      <BubbleSortVisualizer />
    </main>
  )
}

export default Home
