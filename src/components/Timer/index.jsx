import React, { useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const Timer = () => {
  const navigate = useNavigate()
  const { timeRemaining, setTimeRemaining, triggerTimeUp } = useContext(EvaluationContext)

  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeRemaining(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timerId)
          triggerTimeUp()
          navigate('/results', { replace: true })
          return 0
        }
        return prevTime - 1
      })
    }, 1000)

    return () => clearInterval(timerId)
  }, [setTimeRemaining, triggerTimeUp, navigate])

  const formatTimerDisplay = seconds => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    const formattedMins = mins < 10 ? `0${mins}` : `${mins}`
    const formattedSecs = secs < 10 ? `0${secs}` : `${secs}`
    return `00:${formattedMins}:${formattedSecs}`
  }

  return (
    <div className="timer-container">
      <p className="timer-heading">Time Left</p>
      <p className="timer-text">{formatTimerDisplay(timeRemaining)}</p>
    </div>
  )
}

export default Timer
