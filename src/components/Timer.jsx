import { useState, useEffect, useRef } from 'react'

const TOTAL = 60

export default function Timer({ songKey }) {
  const [timeLeft, setTimeLeft] = useState(TOTAL)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    setTimeLeft(TOTAL)
    setRunning(false)
    clearInterval(intervalRef.current)
  }, [songKey])

  useEffect(() => {
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            return 0
          }
          return t - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  function toggle() {
    if (timeLeft === 0) return
    setRunning(r => !r)
  }

  function reset() {
    clearInterval(intervalRef.current)
    setRunning(false)
    setTimeLeft(TOTAL)
  }

  const pct = (timeLeft / TOTAL) * 100
  const isLow = timeLeft <= 10
  const isDone = timeLeft === 0

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const display = `${minutes}:${String(seconds).padStart(2, '0')}`

  return (
    <div className={`timer ${isLow ? 'timer-low' : ''} ${isDone ? 'timer-done' : ''}`}>
      <div className="timer-bar-wrap">
        <div className="timer-bar" style={{ width: `${pct}%` }} />
      </div>
      <div className="timer-body">
        <span className="timer-display">{isDone ? 'CZAS!' : display}</span>
        <div className="timer-buttons">
          <button className="btn btn-timer" onClick={toggle} disabled={isDone}>
            {running ? '⏸ Pauza' : '▶ Start'}
          </button>
          <button className="btn btn-timer-reset" onClick={reset}>
            ↺ Reset
          </button>
        </div>
      </div>
    </div>
  )
}
