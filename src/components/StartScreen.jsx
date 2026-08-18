import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
  exit: {
    opacity: 0,
    y: -30,
    transition: { duration: 0.3 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30, rotateX: -15 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
}

export default function StartScreen({ timeLimit, setTimeLimit, timeOptions, onStart }) {
  return (
    <motion.div
      className="start-screen"
      variants={container}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <motion.h1 variants={item}>
        TYPE RACER
      </motion.h1>
      <motion.p className="subtitle" variants={item}>
        Test your typing speed
      </motion.p>

      <motion.div className="time-selector" variants={item}>
        {timeOptions.map((opt) => (
          <button
            key={opt.value}
            className={`time-btn ${timeLimit === opt.value ? 'active' : ''}`}
            onClick={() => setTimeLimit(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </motion.div>

      <motion.button
        className="start-btn"
        variants={item}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
      >
        START TYPING
      </motion.button>
    </motion.div>
  )
}
