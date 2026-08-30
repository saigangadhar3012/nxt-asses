import React from 'react'
import './index.css'

const ButtonOptionItem = props => {
  const { optionDetails, isSelected, onClickOption } = props
  const { id, text } = optionDetails

  const handleClick = () => {
    onClickOption(id)
  }

  const btnClassName = isSelected ? 'option-button selected-button' : 'option-button'

  return (
    <li className="button-option-item">
      <button type="button" className={btnClassName} onClick={handleClick}>
        {text}
      </button>
    </li>
  )
}

export default ButtonOptionItem
