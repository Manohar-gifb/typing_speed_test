import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const TEXTS = [
  "The quick brown fox jumps over the lazy dog near the riverbank while the sun slowly sets behind the mountains casting golden light across the valley below",
  "Programming is the art of telling another human being what one wants the computer to do with precision and clarity that leaves no room for ambiguity",
  "In the beginning there was nothing which exploded creating stars planets and all the wonders of the universe that we can observe today",
  "Technology is best when it brings people together and enables them to share their ideas knowledge and creativity with the wider world around them",
  "The only way to do great work is to love what you do and never stop learning because the moment you stop growing is the moment you stop living",
  "Success is not final failure is not fatal it is the courage to continue that counts and the determination to keep moving forward no matter what",
  "Life is what happens when you are busy making other plans so take time to look around and appreciate the small moments that make it worthwhile",
  "The beautiful thing about learning is that nobody can take it away from you and knowledge once gained becomes a permanent part of who you are",
  "Innovation distinguishes between a leader and a follower so think different challenge the status quo and create something extraordinary today",
  "Every great developer you know got there by solving problems they were unqualified to solve until they actually did it and learned from the process",
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
}

const fadeItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function TypingTest({ timeLimit, onComplete, onBack }) {
  const [text] = useState(() => TEXTS[Math.floor(Math.random() * TEXTS.length)])
  const [typed, setTyped] = useState('')
  const [timeLeft, setTimeLeft] = useState(timeLimit)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const inputRef = useRef(null)
  const startTimeRef = useRef(null)

  const chars = text.split('')
  const typedChars = typed.split('')
  const correctChars = typedChars.filter((c, i) => c === chars[i]).length
  const elapsed = timeLimit - timeLeft
  const wpm = elapsed > 0 ? Math.round((correctChars / 5) / (elapsed / 60)) : 0
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100

  useEffect(() => {
    if (!started || finished) return
    if (timeLeft <= 0) {
      setFinished(true)
      return
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [started, finished, timeLeft])

  useEffect(() => {
    if (finished) {
      onComplete({
        wpm,
        accuracy,
        correctChars,
        totalTyped: typed.length,
        timeUsed: timeLimit,
      })
    }
  }, [finished])

  const handleInput = useCallback(
    (e) => {
      if (finished) return
      const value = e.target.value

      if (!started) {
        setStarted(true)
        startTimeRef.current = Date.now()
      }

      if (value.length <= text.length) {
        setTyped(value)
        if (value.length === text.length) {
          setFinished(true)
        }
      }
    },
    [started, finished, text]
  )

  const focusInput = () => {
    inputRef.current?.focus()
  }

  const progress = (typed.length / text.length) * 100
  const timeProgress = ((timeLimit - timeLeft) / timeLimit) * 100

  return (
    <motion.div
      className="typing-screen"
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
      onClick={focusInput}
    >
      <motion.div className="typing-header" variants={fadeItem}>
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-value cyan">{wpm}</span>
            <span className="stat-label">WPM</span>
          </div>
          <div className="stat-item">
            <span className="stat-value purple">{accuracy}%</span>
            <span className="stat-label">Accuracy</span>
          </div>
          <div className="stat-item">
            <span className="stat-value pink">{timeLeft}</span>
            <span className="stat-label">Time</span>
          </div>
        </div>
      </motion.div>

      <motion.div className="progress-bar-container" variants={fadeItem}>
        <div className="progress-bar" style={{ width: `${Math.max(timeProgress, progress)}%` }} />
      </motion.div>

      <motion.div
        className="text-display"
        variants={fadeItem}
        whileHover={{ boxShadow: '0 8px 40px rgba(0, 240, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.08)' }}
      >
        {chars.map((char, i) => {
          let className = 'char'
          if (i < typedChars.length) {
            className += typedChars[i] === char ? ' correct' : ' incorrect'
          } else if (i === typedChars.length) {
            className += ' current'
          } else {
            className += ' untyped'
          }
          return (
            <span key={i} className={className}>
              {char}
            </span>
          )
        })}
      </motion.div>

      <input
        ref={inputRef}
        className="hidden-input"
        type="text"
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        value={typed}
        onChange={handleInput}
        disabled={finished}
      />

      {!started && (
        <motion.p
          className="click-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Click anywhere and start typing...
        </motion.p>
      )}
    </motion.div>
  )
}
