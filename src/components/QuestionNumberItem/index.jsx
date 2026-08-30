import React from 'react'
import './index.css'

const QuestionNumberItem = props => {
  const { number, isActive, isAnswered, onClickQuestionNumber } = props

  const getItemClassName = () => {
    let className = 'question-number-btn'
    if (isActive) {
      className += ' active-number'
    } else if (isAnswered) {
      className += ' answered-number'
    } else {
      className += ' default-number'
    }
    return className
  }

  return (
    <li className="question-number-item">
      <button
        type="button"
        className={getItemClassName()}
        onClick={onClickQuestionNumber}
      >
        {number}
      </button>
    </li>
  )
}

export default QuestionNumberItem
