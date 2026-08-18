import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Scene3D from './components/Scene3D'
import TypingTest from './components/TypingTest'
import Results from './components/Results'
import StartScreen from './components/StartScreen'
import './App.css'

const TIME_OPTIONS = [
  { label: '15s', value: 15 },
  { label: '30s', value: 30 },
  { label: '60s', value: 60 },
  { label: '120s', value: 120 },
]

export default function App() {
  const [gameState, setGameState] = useState('start')
  const [timeLimit, setTimeLimit] = useState(30)
  const [results, setResults] = useState(null)

  const handleStart = useCallback(() => {
    setGameState('typing')
    setResults(null)
  }, [])

  const handleComplete = useCallback((result) => {
    setResults(result)
    setGameState('results')
  }, [])

  const handleRestart = useCallback(() => {
    setGameState('typing')
    setResults(null)
  }, [])

  const handleBack = useCallback(() => {
    setGameState('start')
    setResults(null)
  }, [])

  return (
    <div className="app">
      <Scene3D gameState={gameState} />
      <div className="ui-layer">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <StartScreen
              key="start"
              timeLimit={timeLimit}
              setTimeLimit={setTimeLimit}
              timeOptions={TIME_OPTIONS}
              onStart={handleStart}
            />
          )}
          {gameState === 'typing' && (
            <TypingTest
              key="typing"
              timeLimit={timeLimit}
              onComplete={handleComplete}
              onBack={handleBack}
            />
          )}
          {gameState === 'results' && results && (
            <Results
              key="results"
              results={results}
              onRestart={handleRestart}
              onBack={handleBack}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
