import { Link } from "react-router-dom";
import heroImg from "../assets/hero.jpeg";
import Game from "../components/Game";

function Home() {
  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <div className="hero-section">

        {/* LEFT TEXT */}
        <div className="hero-left">
          <h1>
            Hi, I'm <span>Armaan Jain</span>
          </h1>

          <h2>I'm an AI & Game Developer</h2>

          <p>
            I create intelligent systems and immersive gaming experiences.
            Passionate about blending AI with creativity to build something unique.
          </p>

          <div className="hero-buttons">
            <Link to="/projects">
              <button className="btn primary">🚀 Projects</button>
            </Link>

            <Link to="/contact">
              <button className="btn secondary">📩 Contact</button>
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-right">
          <div className="circle">
            <img src={heroImg} alt="Armaan" />
          </div>
        </div>

      </div>

      {/* GAME BELOW */}
      <h2 className="minigame-title">🎮 Minigame</h2>
      <Game />

    </div>
  );
}

export default Home;