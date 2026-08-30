import React from 'react'
import './index.css'

const Select = props => {
  const { options, selectedOptionId, onChangeSelectOption } = props

  const handleChange = e => {
    onChangeSelectOption(e.target.value)
  }

  return (
    <div className="select-container">
      <select
        className="select-element"
        value={selectedOptionId || (options.length > 0 ? options[0].id : '')}
        onChange={handleChange}
      >
        {options.map(eachOption => (
          <option key={eachOption.id} value={eachOption.id} className="select-option">
            {eachOption.text}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select
