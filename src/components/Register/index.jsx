import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ImageWithFallback from '../Assets/ImageWithFallback'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const Register = () => {
  const navigate = useNavigate()
  const { isDarkTheme } = useContext(EvaluationContext)

  const [fullName, setFullName] = useState('')
  const [username, setUsernameInput] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const onSubmitRegister = e => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match')
      return
    }

    if (password.length < 4) {
      setErrorMsg('Password must be at least 4 characters')
      return
    }

    // Save registered user locally
    const existingUsers = JSON.parse(localStorage.getItem('nxt_assess_users') || '[]')
    const userExists = existingUsers.some(u => u.username === username)

    if (userExists) {
      setErrorMsg('Username already exists. Please choose another username or Login.')
      return
    }

    const newUser = { fullName, username, email, password }
    existingUsers.push(newUser)
    localStorage.setItem('nxt_assess_users', JSON.stringify(existingUsers))

    setSuccessMsg('Registration successful! Redirecting to login...')
    setTimeout(() => {
      navigate('/login')
    }, 1500)
  }

  return (
    <div className={`register-container ${isDarkTheme ? 'dark-register' : 'light-register'}`}>
      <div className="register-card">
        <ImageWithFallback
          src="https://assets.ccbp.in/frontend/react-js/nxt-assess-logo-img.png"
          alt="login website logo"
          className="register-website-logo"
        />
        <h2 className="register-heading">Create New Account</h2>

        <form className="register-form" onSubmit={onSubmitRegister}>
          <div className="input-container">
            <label className="input-label" htmlFor="fullName">
              FULL NAME
            </label>
            <input
              type="text"
              id="fullName"
              className="register-input-field"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="regUsername">
              USERNAME
            </label>
            <input
              type="text"
              id="regUsername"
              className="register-input-field"
              value={username}
              onChange={e => setUsernameInput(e.target.value)}
              placeholder="Choose a username"
              required
            />
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="email">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              id="email"
              className="register-input-field"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="regPassword">
              PASSWORD
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="regPassword"
              className="register-input-field"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Create a password"
              required
            />
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="confirmPassword">
              CONFIRM PASSWORD
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="confirmPassword"
              className="register-input-field"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              required
            />
          </div>

          <div className="show-password-container">
            <input
              type="checkbox"
              id="showRegPassword"
              className="checkbox-input"
              checked={showPassword}
              onChange={() => setShowPassword(prev => !prev)}
            />
            <label className="show-password-label" htmlFor="showRegPassword">
              Show Passwords
            </label>
          </div>

          <button type="submit" className="register-button">
            Register
          </button>

          {errorMsg && <p className="error-message">*{errorMsg}</p>}
          {successMsg && <p className="success-message">{successMsg}</p>}
        </form>

        <div className="login-link-container">
          <p className="login-link-text">
            Already have an account?{' '}
            <Link to="/login" className="login-link">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
