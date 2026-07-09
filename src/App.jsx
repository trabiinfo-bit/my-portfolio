import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="container">
      <div className="glass-card">
        <h1 className="title">Hello World</h1>
        <p className="subtitle">Welcome to my new application, built with React and Vite.</p>
        <div className="cta-group">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Learn More</button>
        </div>
      </div>
      <div className="background-blob blob-1"></div>
      <div className="background-blob blob-2"></div>
    </div>
  )
}

export default App
