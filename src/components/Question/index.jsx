import React from 'react'
import ButtonOptionItem from '../ButtonOptionItem'
import ImageOptionItem from '../ImageOptionItem'
import Select from '../Select'
import './index.css'

const Question = props => {
  const {
    questionDetails,
    questionNumber,
    totalQuestions,
    selectedOptionId,
    onSelectOption,
    onClickNextQuestion
  } = props

  if (!questionDetails) return null

  const { id, question_text, options_type, options } = questionDetails

  const renderOptions = () => {
    switch (options_type) {
      case 'DEFAULT':
        return (
          <ul className="default-options-list">
            {options.map(eachOption => (
              <ButtonOptionItem
                key={eachOption.id}
                optionDetails={eachOption}
                isSelected={selectedOptionId === eachOption.id}
                onClickOption={optionId => onSelectOption(id, optionId)}
              />
            ))}
          </ul>
        )
      case 'IMAGE':
        return (
          <ul className="image-options-list">
            {options.map(eachOption => (
              <ImageOptionItem
                key={eachOption.id}
                optionDetails={eachOption}
                isSelected={selectedOptionId === eachOption.id}
                onClickOption={optionId => onSelectOption(id, optionId)}
              />
            ))}
          </ul>
        )
      case 'SINGLE_SELECT':
        return (
          <Select
            options={options}
            selectedOptionId={selectedOptionId}
            onChangeSelectOption={optionId => onSelectOption(id, optionId)}
          />
        )
      default:
        return null
    }
  }

  const isLastQuestion = questionNumber === totalQuestions

  return (
    <div className="question-container">
      <h2 className="question-text">
        {questionNumber}. {question_text}
      </h2>
      <div className="options-container">{renderOptions()}</div>
      <div className="question-footer">
        {!isLastQuestion && (
          <button
            type="button"
            className="next-question-btn"
            onClick={onClickNextQuestion}
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  )
}

export default Question
