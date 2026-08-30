import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { EvaluationContextProvider } from './context/EvaluationContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './components/Login'
import Register from './components/Register'
import Home from './components/Home'
import Assessment from './components/Assessment'
import Results from './components/Results'
import NotFound from './components/NotFound'
import './App.css'

const App = () => {
  return (
    <EvaluationContextProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/results" element={<Results />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </EvaluationContextProvider>
  )
}

export default App
