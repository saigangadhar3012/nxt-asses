import React from 'react'
import './index.css'

const ImageOptionItem = props => {
  const { optionDetails, isSelected, onClickOption } = props
  const { id, text, image_url } = optionDetails

  const handleClick = () => {
    onClickOption(id)
  }

  const containerClassName = isSelected ? 'image-option-container selected-image-option' : 'image-option-container'

  return (
    <li className="image-option-item">
      <button type="button" className={containerClassName} onClick={handleClick}>
        <img src={image_url} alt={text} className="option-image" />
      </button>
    </li>
  )
}

export default ImageOptionItem
