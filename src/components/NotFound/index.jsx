import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import ImageWithFallback from '../Assets/ImageWithFallback'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const NotFound = () => {
  const { isDarkTheme } = useContext(EvaluationContext)

  return (
    <div className={`not-found-container ${isDarkTheme ? 'dark-not-found' : 'light-not-found'}`}>
      <ImageWithFallback
        src="https://assets.ccbp.in/frontend/react-js/nxt-assess-not-found-img.png"
        alt="not found"
        className="not-found-image"
      />
      <h1 className="not-found-heading">Page Not Found</h1>
      <p className="not-found-description">
        We are sorry, the page you requested could not be found.
      </p>
      <Link to="/">
        <button type="button" className="go-home-button">
          Go to Home
        </button>
      </Link>
    </div>
  )
}

export default NotFound
