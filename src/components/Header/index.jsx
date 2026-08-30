import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { FiSun, FiMoon, FiUser, FiLogOut } from 'react-icons/fi'
import ImageWithFallback from '../Assets/ImageWithFallback'
import { EvaluationContext } from '../../context/EvaluationContext'
import './index.css'

const Header = () => {
  const navigate = useNavigate()
  const { isDarkTheme, toggleTheme, username, resetAssessment } = useContext(EvaluationContext)

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    resetAssessment()
    navigate('/login', { replace: true })
  }

  return (
    <nav className={`nav-header ${isDarkTheme ? 'dark-header' : 'light-header'}`}>
      <div className="nav-content">
        <Link to="/" className="logo-link">
          <ImageWithFallback
            src="https://assets.ccbp.in/frontend/react-js/nxt-assess-logo-img.png"
            alt="website logo"
            className="website-logo"
          />
        </Link>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={isDarkTheme ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkTheme ? <FiSun className="theme-icon sun" /> : <FiMoon className="theme-icon moon" />}
          </button>

          <div className="profile-badge" title={`Profile: ${username}`}>
            <div className="avatar-circle">
              <FiUser className="avatar-icon" />
            </div>
            <span className="profile-username">{username}</span>
          </div>

          <button
            type="button"
            className="logout-desktop-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>

          <button
            type="button"
            className="logout-mobile-btn"
            onClick={onClickLogout}
            title="Logout"
          >
            <FiLogOut className="logout-icon" />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Header
