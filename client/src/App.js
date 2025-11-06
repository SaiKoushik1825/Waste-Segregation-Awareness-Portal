import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Feedback from './components/Feedback';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <nav className="navbar">
            <h1>WasteSegregationAwarenessPortal</h1>
            <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
              {isMenuOpen ? '✖' : '☰'}
            </button>
            <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
              <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
              <li><Link to="/quiz" onClick={() => setIsMenuOpen(false)}>Quiz</Link></li>
              <li><Link to="/feedback" onClick={() => setIsMenuOpen(false)}>Feedback</Link></li>
              <li><Link to="/chat" onClick={() => setIsMenuOpen(false)}>Chatbot</Link></li>
            </ul>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/chat" element={<Chatbot />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;