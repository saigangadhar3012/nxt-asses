import React from 'react'
import Question from '../Question'
import QuestionPalette from '../QuestionPalette'
import './index.css'

const AssessmentConfiguration = props => {
  const {
    activeQuestion,
    activeQuestionIndex,
    totalQuestions,
    selectedOptionId,
    onSelectOption,
    onClickNextQuestion
  } = props

  return (
    <div className="assessment-configuration-container">
      <div className="question-section shadow-card">
        <Question
          questionDetails={activeQuestion}
          questionNumber={activeQuestionIndex + 1}
          totalQuestions={totalQuestions}
          selectedOptionId={selectedOptionId}
          onSelectOption={onSelectOption}
          onClickNextQuestion={onClickNextQuestion}
        />
      </div>

      <div className="palette-section">
        <QuestionPalette />
      </div>
    </div>
  )
}

export default AssessmentConfiguration
