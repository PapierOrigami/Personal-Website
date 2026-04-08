function Projects() {
  return (
    <div className="projects-section">
      <h1 className="projects-title">🚀 My Projects</h1>

      <div className="projects-grid">

        {/* AI FACE RECOGNITION */}
        <div className="project-card highlight">
          <h2>AI Face Recognition System</h2>

          <p>
            Built an AI-based attendance system using facial recognition with high accuracy.
          </p>

          <div className="tags">
            <span>Python</span>
            <span>OpenCV</span>
            <span>Machine Learning</span>
          </div>

          <div className="project-buttons">
            <button>🔗 Live</button>
            <button>💻 Code</button>
          </div>
        </div>

        {/* 2D FIGHTING GAME */}
        <div className="project-card">
          <h2>2D Fighting Game</h2>

          <p>
            Physics-based 2D fighting game with attack mechanics and knockback system.
          </p>

          <div className="tags">
            <span>React</span>
            <span>JavaScript</span>
            <span>Game Dev</span>
          </div>

          <div className="project-buttons">
            <button>🔗 Live</button>
            <button>💻 Code</button>
          </div>
        </div>

        {/* SMART SHOPPING BOT */}
        <div className="project-card">
          <h2>Smart Shopping Bot</h2>

          <p>
            Automated online product search and ordering using intelligent scripts.
          </p>

          <div className="tags">
            <span>Python</span>
            <span>Automation</span>
            <span>Web Scraping</span>
          </div>

          <div className="project-buttons">
            <button>🔗 Live</button>
            <button>💻 Code</button>
          </div>
        </div>

        {/* FLAPPY BIRD AI */}
        <div className="project-card">
          <h2>Flappy Bird AI 🐦</h2>

          <p>
            AI-powered Flappy Bird where the model learns to play using reinforcement learning.
          </p>

          <div className="tags">
            <span>Python</span>
            <span>AI</span>
            <span>Reinforcement Learning</span>
          </div>

          <div className="project-buttons">
            <button>🔗 Live</button>
            <button>💻 Code</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Projects;