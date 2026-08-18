import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3 },
  },
}

const item = {
  hidden: { opacity: 0, y: 40, rotateX: -20, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 80, damping: 15 },
  },
}

const cardItem = {
  hidden: { opacity: 0, scale: 0.5, rotateY: -30 },
  show: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12, delay: 0.3 },
  },
}

function getRating(wpm) {
  if (wpm >= 120) return { text: 'LEGENDARY', color: '#ffcc00' }
  if (wpm >= 90) return { text: 'EXCELLENT', color: '#00ff88' }
  if (wpm >= 70) return { text: 'GREAT', color: '#00f0ff' }
  if (wpm >= 50) return { text: 'GOOD', color: '#b400ff' }
  if (wpm >= 30) return { text: 'DECENT', color: '#ff00d4' }
  return { text: 'KEEP PRACTICING', color: '#ff3355' }
}

export default function Results({ results, onRestart, onBack }) {
  const { wpm, accuracy, correctChars, totalTyped, timeUsed } = results
  const rating = getRating(wpm)

  return (
    <motion.div
      className="results-screen"
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <motion.h2 className="results-title" variants={item}>
        Test Complete
      </motion.h2>

      <motion.div className="wpm-big" variants={item}>
        <motion.div
          className="wpm-number"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.4 }}
        >
          {wpm}
        </motion.div>
        <div className="wpm-label">Words Per Minute</div>
        <motion.div
          className="wpm-rating"
          style={{ color: rating.color }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {rating.text}
        </motion.div>
      </motion.div>

      <motion.div className="results-grid" variants={item}>
        <motion.div className="result-card" variants={cardItem} whileHover={{ y: -5, boxShadow: '0 8px 30px rgba(0,240,255,0.2)' }}>
          <div className="value" style={{ color: '#00f0ff' }}>{accuracy}%</div>
          <div className="label">Accuracy</div>
        </motion.div>
        <motion.div className="result-card" variants={cardItem} whileHover={{ y: -5, boxShadow: '0 8px 30px rgba(180,0,255,0.2)' }}>
          <div className="value" style={{ color: '#b400ff' }}>{correctChars}</div>
          <div className="label">Correct</div>
        </motion.div>
        <motion.div className="result-card" variants={cardItem} whileHover={{ y: -5, boxShadow: '0 8px 30px rgba(255,0,212,0.2)' }}>
          <div className="value" style={{ color: '#ff00d4' }}>{totalTyped}</div>
          <div className="label">Total Typed</div>
        </motion.div>
      </motion.div>

      <motion.div className="results-actions" variants={item}>
        <motion.button
          className="retry-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
        >
          Try Again
        </motion.button>
        <motion.button
          className="home-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
        >
          Home
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
