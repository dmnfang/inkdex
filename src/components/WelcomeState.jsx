import './WelcomeState.css'

function WelcomeState({ onGetStarted }) {
  return (
    <div className="welcome-state">
      <div className="welcome-illustration">
        {/* Illustration goes here */}
        <div className="welcome-illustration-placeholder" />
      </div>
      <div className="welcome-text">
        <h1 className="welcome-title">Welcome to Inkdex.</h1>
        <p className="welcome-subtitle">
          Create your first universe to start writing your comic script and building your world bible.
        </p>
      </div>
      <button className="welcome-btn" onClick={onGetStarted}>
        + Create your universe
      </button>
    </div>
  )
}

export default WelcomeState