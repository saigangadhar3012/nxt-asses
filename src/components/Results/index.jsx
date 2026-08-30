import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../Header'
import ImageWithFallback from '../Assets/ImageWithFallback'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const Results = () => {
  const navigate = useNavigate()
  const {
    isDarkTheme,
    questions,
    isTimeUp,
    score,
    timeTaken,
    resetAssessment
  } = useContext(EvaluationContext)

  const onClickReattempt = () => {
    resetAssessment()
    navigate('/assessment')
  }

  const renderSubmittedView = () => (
    <div className="results-card">
      <ImageWithFallback
        src="https://assets.ccbp.in/frontend/react-js/nxt-assess-submited-img.png"
        alt="submit"
        className="results-image"
      />
      <h1 className="results-heading">
        Congrats! You have completed the assessment.
      </h1>
      <div className="score-details-container">
        <p className="results-score-text">
          Time Taken: <span className="highlight-text">{timeTaken}</span>
        </p>
        <p className="results-score-text">
          Your Score: <span className="highlight-text">{score}</span> / {questions.length || 10}
        </p>
      </div>
      <button
        type="button"
        className="reattempt-button"
        onClick={onClickReattempt}
      >
        Reattempt
      </button>
    </div>
  )

  const renderTimeUpView = () => (
    <div className="results-card">
      <ImageWithFallback
        src="https://assets.ccbp.in/frontend/react-js/nxt-assess-time-up-img.png"
        alt="time up"
        className="results-image"
      />
      <h1 className="results-heading">Time is up!</h1>
      <p className="results-description">
        You did not complete the assessment within the time limit.
      </p>
      <div className="score-details-container">
        <p className="results-score-text">
          Your Score: <span className="highlight-text">{score}</span> / {questions.length || 10}
        </p>
      </div>
      <button
        type="button"
        className="reattempt-button"
        onClick={onClickReattempt}
      >
        Reattempt
      </button>
    </div>
  )

  return (
    <>
      <Header />
      <div className={`results-container ${isDarkTheme ? 'dark-results' : 'light-results'}`}>
        {isTimeUp ? renderTimeUpView() : renderSubmittedView()}
      </div>
    </>
  )
}

export default Results
