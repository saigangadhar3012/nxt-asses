import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import QuestionNumberItem from '../QuestionNumberItem'
import Timer from '../Timer'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const QuestionPalette = props => {
  const navigate = useNavigate()
  const {
    questions,
    activeQuestionIndex,
    setActiveQuestionIndex,
    answers,
    submitAssessment
  } = useContext(EvaluationContext)

  const answeredCount = Object.keys(answers).length
  const totalQuestions = questions.length
  const unansweredCount = totalQuestions - answeredCount

  const onClickSubmit = () => {
    submitAssessment()
    navigate('/results', { replace: true })
  }

  return (
    <div className="question-palette-container">
      <Timer />
      
      <div className="counts-container">
        <div className="count-badge answered-badge">
          <span className="count-number">{answeredCount}</span>
          <span className="count-label">Answered</span>
        </div>
        <div className="count-badge unanswered-badge">
          <span className="count-number">{unansweredCount}</span>
          <span className="count-label">Unanswered</span>
        </div>
      </div>

      <div className="palette-grid-container">
        <h3 className="palette-heading">Questions ({totalQuestions})</h3>
        <ul className="question-numbers-list">
          {questions.map((q, index) => (
            <QuestionNumberItem
              key={q.id}
              number={index + 1}
              isActive={activeQuestionIndex === index}
              isAnswered={answers[q.id] !== undefined}
              onClickQuestionNumber={() => setActiveQuestionIndex(index)}
            />
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="submit-assessment-btn"
        onClick={onClickSubmit}
      >
        Submit Assessment
      </button>
    </div>
  )
}

export default QuestionPalette
