import React, { createContext, useState, useEffect } from 'react'
import Cookies from 'js-cookie'

export const EvaluationContext = createContext()

export const EvaluationContextProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    return localStorage.getItem('nxt_assess_dark_theme') === 'true'
  })

  const [username, setUsername] = useState(() => {
    return localStorage.getItem('nxt_assess_username') || 'rahul'
  })

  const [questions, setQuestions] = useState([])
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(600) // 10 minutes = 600 seconds
  const [isAssessmentSubmitted, setIsAssessmentSubmitted] = useState(false)
  const [isTimeUp, setIsTimeUp] = useState(false)
  const [score, setScore] = useState(0)
  const [timeTaken, setTimeTaken] = useState('00:00:00')

  useEffect(() => {
    localStorage.setItem('nxt_assess_dark_theme', isDarkTheme)
  }, [isDarkTheme])

  const toggleTheme = () => {
    setIsDarkTheme(prev => !prev)
  }

  const selectOption = (questionId, optionId) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }))
  }

  const calculateScore = (questionsList, userAnswers) => {
    let currentScore = 0
    questionsList.forEach(q => {
      const selectedOptionId = userAnswers[q.id]
      if (selectedOptionId) {
        const selectedOption = q.options.find(opt => opt.id === selectedOptionId)
        if (selectedOption) {
          const isCorrect = 
            selectedOption.is_correct === "TRUE" || 
            selectedOption.is_correct === true || 
            selectedOption.is_correct === "true"
          if (isCorrect) {
            currentScore += 1
          }
        }
      }
    })
    return currentScore
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    const formattedMins = mins < 10 ? `0${mins}` : `${mins}`
    const formattedSecs = secs < 10 ? `0${secs}` : `${secs}`
    return `00:${formattedMins}:${formattedSecs}`
  }

  const submitAssessment = () => {
    const totalTimeSpent = 600 - timeRemaining
    const calculatedScore = calculateScore(questions, answers)
    setScore(calculatedScore)
    setTimeTaken(formatTime(totalTimeSpent))
    setIsAssessmentSubmitted(true)
  }

  const triggerTimeUp = () => {
    const calculatedScore = calculateScore(questions, answers)
    setScore(calculatedScore)
    setTimeTaken('00:10:00')
    setIsTimeUp(true)
  }

  const resetAssessment = () => {
    setActiveQuestionIndex(0)
    setAnswers({})
    setTimeRemaining(600)
    setIsAssessmentSubmitted(false)
    setIsTimeUp(false)
    setScore(0)
    setTimeTaken('00:00:00')
  }

  return (
    <EvaluationContext.Provider
      value={{
        isDarkTheme,
        toggleTheme,
        username,
        setUsername,
        questions,
        setQuestions,
        activeQuestionIndex,
        setActiveQuestionIndex,
        answers,
        selectOption,
        timeRemaining,
        setTimeRemaining,
        isAssessmentSubmitted,
        isTimeUp,
        score,
        timeTaken,
        submitAssessment,
        triggerTimeUp,
        resetAssessment
      }}
    >
      {children}
    </EvaluationContext.Provider>
  )
}
