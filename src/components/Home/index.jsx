import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../Header'
import ImageWithFallback from '../Assets/ImageWithFallback'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const Home = () => {
  const navigate = useNavigate()
  const { isDarkTheme } = useContext(EvaluationContext)

  const onClickStartAssessment = () => {
    navigate('/assessment')
  }

  return (
    <>
      <Header />
      <div className={`home-container ${isDarkTheme ? 'dark-home' : 'light-home'}`}>
        <div className="home-content">
          <div className="instructions-card">
            <h1 className="instructions-heading">Instructions</h1>
            <ol className="instructions-list">
              <li className="instruction-item">
                <span className="instruction-bold">Total Questions:</span> 10
              </li>
              <li className="instruction-item">
                <span className="instruction-bold">Types of Questions:</span> MCQs (Default, Image, Single Select)
              </li>
              <li className="instruction-item">
                <span className="instruction-bold">Duration:</span> 10 Minutes
              </li>
              <li className="instruction-item">
                <span className="instruction-bold">Navigation:</span> You can click on any question number in the question palette to jump to that question.
              </li>
              <li className="instruction-item">
                <span className="instruction-bold">Submission:</span> Answered and unanswered questions count will be displayed. You can submit at any time or when the timer ends.
              </li>
            </ol>
            <button
              type="button"
              className="start-assessment-btn"
              onClick={onClickStartAssessment}
            >
              Start Assessment
            </button>
          </div>

          <div className="home-image-container">
            <ImageWithFallback
              src="https://assets.ccbp.in/frontend/react-js/nxt-assess-home-img.png"
              alt="assessment"
              className="assessment-image"
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
