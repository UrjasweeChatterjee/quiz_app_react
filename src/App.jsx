import { useState } from 'react'
import './App.css'
import quizQuestions from './quizData'

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [userAnswers, setUserAnswers] = useState({})
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleAnswerClick = (optionIndex) => {
    setUserAnswers({
      ...userAnswers,
      [currentQuestion]: optionIndex
    })
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    setShowResults(true)
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setUserAnswers({})
    setShowResults(false)
  }

  const calculateScore = () => {
    let score = 0
    quizQuestions.forEach((question, index) => {
      if (userAnswers[index] === question.correctAnswer) {
        score++
      }
    })
    return score
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  if (showResults) {
    const score = calculateScore()
    return (
      <div className={`app ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
        <header className="navbar">
          <h1>Quiz App</h1>
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </header>

        <div className="results-container">
          <h2>Quiz Results</h2>
          <div className="score-display">
            <p className="score-text">You scored</p>
            <p className="score-number">{score} / {quizQuestions.length}</p>
            <p className="score-percentage">{((score / quizQuestions.length) * 100).toFixed(0)}%</p>
          </div>

          <div className="answers-review">
            {quizQuestions.map((question, index) => (
              <div key={question.id} className="review-item">
                <p className="review-question">
                  <strong>Q{index + 1}:</strong> {question.question}
                </p>
                <p className={userAnswers[index] === question.correctAnswer ? 'correct' : 'incorrect'}>
                  Your answer: {question.options[userAnswers[index]] || 'Not answered'}
                  {userAnswers[index] !== question.correctAnswer && (
                    <span className="correct-answer">
                      {' '}(Correct: {question.options[question.correctAnswer]})
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>

          <button className="restart-button" onClick={handleRestart}>
            Restart Quiz
          </button>
        </div>
      </div>
    )
  }

  const question = quizQuestions[currentQuestion]

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <header className="navbar">
        <h1>Quizapp</h1>
        <button className="theme-toggle" onClick={toggleDarkMode}>
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </header>

      <div className="quiz-container">
        <div className="question-counter">
          Question {currentQuestion + 1} of {quizQuestions.length}
        </div>

        <div className="question-section">
          <h2 className="question-text">{question.question}</h2>
        </div>

        <div className="options-section">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={`option-button ${userAnswers[currentQuestion] === index ? 'selected' : ''}`}
              onClick={() => handleAnswerClick(index)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="navigation-section">
          <button
            className="nav-button"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            ← Previous
          </button>

          {currentQuestion === quizQuestions.length - 1 ? (
            <button
              className="submit-button"
              onClick={handleSubmit}
            >
              Submit Quiz
            </button>
          ) : (
            <button
              className="nav-button"
              onClick={handleNext}
              disabled={currentQuestion === quizQuestions.length - 1}
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
