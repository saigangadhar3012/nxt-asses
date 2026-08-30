import React, { useState, useEffect, useContext, useCallback } from 'react'
import Cookies from 'js-cookie'
import { ThreeDots } from 'react-loader-spinner'
import Header from '../Header'
import ImageWithFallback from '../Assets/ImageWithFallback'
import AssessmentConfiguration from '../AssessmentConfiguration'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Assessment = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  
  const {
    isDarkTheme,
    questions,
    setQuestions,
    activeQuestionIndex,
    setActiveQuestionIndex,
    answers,
    selectOption,
  } = useContext(EvaluationContext)

  const getQuestions = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/assess/questions'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(url, options)
      if (response.ok === true) {
        const data = await response.json()
        setQuestions(data.questions)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [setQuestions])

  useEffect(() => {
    getQuestions()
  }, [getQuestions])

  // Automatically select first option for SINGLE_SELECT questions when active
  useEffect(() => {
    if (apiStatus === apiStatusConstants.success && questions.length > 0) {
      const activeQuestion = questions[activeQuestionIndex]
      if (
        activeQuestion &&
        activeQuestion.options_type === 'SINGLE_SELECT' &&
        answers[activeQuestion.id] === undefined &&
        activeQuestion.options &&
        activeQuestion.options.length > 0
      ) {
        selectOption(activeQuestion.id, activeQuestion.options[0].id)
      }
    }
  }, [apiStatus, questions, activeQuestionIndex, answers, selectOption])

  const onClickNextQuestion = () => {
    if (activeQuestionIndex < questions.length - 1) {
      setActiveQuestionIndex(prev => prev + 1)
    }
  }

  const renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots color="#0ea5e9" height="50" width="50" />
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-view-container">
      <ImageWithFallback
        src="https://assets.ccbp.in/frontend/react-js/nxt-assess-failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We are having some trouble processing your request. Please try again.
      </p>
      <button
        type="button"
        className="retry-button"
        onClick={getQuestions}
      >
        Retry
      </button>
    </div>
  )

  const renderSuccessView = () => {
    const activeQuestion = questions[activeQuestionIndex]
    const selectedOptionId = activeQuestion ? answers[activeQuestion.id] : undefined

    return (
      <AssessmentConfiguration
        activeQuestion={activeQuestion}
        activeQuestionIndex={activeQuestionIndex}
        totalQuestions={questions.length}
        selectedOptionId={selectedOptionId}
        onSelectOption={selectOption}
        onClickNextQuestion={onClickNextQuestion}
      />
    )
  }

  const renderAssessmentContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoaderView()
      case apiStatusConstants.failure:
        return renderFailureView()
      case apiStatusConstants.success:
        return renderSuccessView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div
        className={`assessment-container ${
          isDarkTheme ? 'dark-theme dark-assessment' : 'light-assessment'
        }`}
      >
        {renderAssessmentContent()}
      </div>
    </>
  )
}

export default Assessment
