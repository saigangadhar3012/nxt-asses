import React, { useState, useContext } from 'react'
import { Navigate, useNavigate, Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import ImageWithFallback from '../Assets/ImageWithFallback'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const Login = () => {
  const navigate = useNavigate()
  const { setUsername, isDarkTheme } = useContext(EvaluationContext)

  const [usernameInput, setUsernameInput] = useState('')
  const [passwordInput, setPasswordInput] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotInput, setForgotInput] = useState('')
  const [forgotMsg, setForgotMsg] = useState('')

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onChangeUsername = e => {
    setUsernameInput(e.target.value)
  }

  const onChangePassword = e => {
    setPasswordInput(e.target.value)
  }

  const onChangeShowPassword = () => {
    setShowPassword(prev => !prev)
  }

  const onSubmitSuccess = token => {
    Cookies.set('jwt_token', token, { expires: 30 })
    localStorage.setItem('nxt_assess_username', usernameInput)
    setUsername(usernameInput)
    navigate('/', { replace: true })
  }

  const onSubmitFailure = error => {
    setShowSubmitError(true)
    setErrorMsg(error)
  }

  const onSubmitForm = async e => {
    e.preventDefault()
    setShowSubmitError(false)
    setErrorMsg('')

    // Check if user was registered locally first
    const localUsers = JSON.parse(localStorage.getItem('nxt_assess_users') || '[]')
    const matchedLocalUser = localUsers.find(
      u => u.username.toLowerCase() === usernameInput.toLowerCase()
    )

    if (matchedLocalUser) {
      if (matchedLocalUser.password === passwordInput) {
        onSubmitSuccess('mock_jwt_token_local_user_' + matchedLocalUser.username)
        return
      } else {
        onSubmitFailure('Password is incorrect')
        return
      }
    }

    // Call API for standard CCBP credentials (e.g. rahul / rahul@2021)
    const userDetails = { username: usernameInput, password: passwordInput }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg)
      }
    } catch (err) {
      onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  const handleForgotSubmit = e => {
    e.preventDefault()
    if (!forgotInput) return
    setForgotMsg(`Demo Hint: For standard CCBP evaluation, use username "rahul" and password "rahul@2021". ${forgotInput}`)
    setTimeout(() => {
      setForgotMsg('')
      setShowForgotModal(false)
      setForgotInput('')
    }, 2500)
  }

  return (
    <div className={`login-container ${isDarkTheme ? 'dark-login' : 'light-login'}`}>
      <div className="login-card">
        <ImageWithFallback
          src="https://assets.ccbp.in/frontend/react-js/nxt-assess-logo-img.png"
          alt="login website logo"
          className="login-website-logo"
        />

        <form className="form-container" onSubmit={onSubmitForm}>
          <div className="input-container">
            <label className="input-label" htmlFor="username">
              USERNAME
            </label>
            <input
              type="text"
              id="username"
              className="username-input-field"
              value={usernameInput}
              onChange={onChangeUsername}
              placeholder="Username"
              required
            />
          </div>

          <div className="input-container">
            <div className="label-forgot-row">
              <label className="input-label" htmlFor="password">
                PASSWORD
              </label>
              <button
                type="button"
                className="forgot-password-link"
                onClick={() => setShowForgotModal(true)}
              >
                Forgot Password?
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              className="password-input-field"
              value={passwordInput}
              onChange={onChangePassword}
              placeholder="Password"
              required
            />
          </div>

          <div className="show-password-container">
            <input
              type="checkbox"
              id="showPassword"
              className="checkbox-input"
              checked={showPassword}
              onChange={onChangeShowPassword}
            />
            <label className="show-password-label" htmlFor="showPassword">
              Show Password
            </label>
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
          {showSubmitError && <p className="error-message">*{errorMsg}</p>}
        </form>

        <div className="register-link-container">
          <p className="register-link-text">
            Don't have an account?{' '}
            <Link to="/register" className="register-link">
              Register / Sign Up
            </Link>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-overlay">
          <div className={`modal-content ${isDarkTheme ? 'dark-modal' : 'light-modal'}`}>
            <h3 className="modal-title">Reset Your Password</h3>
            <p className="modal-subtitle">
              Enter your registered username or email to receive password reset instructions.
            </p>
            <form onSubmit={handleForgotSubmit}>
              <input
                type="text"
                className="modal-input"
                placeholder="Username or Email"
                value={forgotInput}
                onChange={e => setForgotInput(e.target.value)}
                required
              />
              {forgotMsg && <p className="modal-success-msg">{forgotMsg}</p>}
              <div className="modal-actions">
                <button
                  type="button"
                  className="modal-cancel-btn"
                  onClick={() => setShowForgotModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="modal-submit-btn">
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Login
