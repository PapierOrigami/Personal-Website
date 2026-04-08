import { useEffect, useRef, useState } from "react";
import avatar from "../assets/hero.jpeg";

function Game() {
  const characterRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const character = characterRef.current;

    // JUMP
    const handleJump = (e) => {
      if (e.code !== "Space") return;

      if (!character.classList.contains("jump")) {
        character.classList.add("jump");

        setTimeout(() => {
          character.classList.remove("jump");
        }, 800); // ⬅️ longer jump
      }
    };

    document.addEventListener("keydown", handleJump);

    // COLLISION LOOP (FIXED FOR MULTIPLE GHOSTS)
    const interval = setInterval(() => {
      const charRect = character.getBoundingClientRect();
      const obstacles = document.querySelectorAll(".ghost");

      obstacles.forEach((obstacle) => {
        const obstacleRect = obstacle.getBoundingClientRect();

        const isColliding =
          charRect.right > obstacleRect.left + 10 &&
          charRect.left < obstacleRect.right - 10 &&
          charRect.bottom > obstacleRect.top + 20;

        if (isColliding) {
          setIsPlaying(false);

          // RESET ALL GHOSTS
          obstacles.forEach((obs) => {
            obs.classList.remove("move", "move2", "move3");
            obs.style.left = "100%";
          });
        }
      });
    }, 10);

    return () => {
      clearInterval(interval);
      document.removeEventListener("keydown", handleJump);
    };
  }, [isPlaying]);

  return (
    <div className="game-container">

      {/* PLAY BUTTON */}
      {!isPlaying && (
        <div className="overlay">
          <button
            className="btn"
            onClick={() => {
              const obstacles = document.querySelectorAll(".ghost");

              // RESET BEFORE START
              obstacles.forEach((obs) => {
                obs.style.left = "100%";
              });

              setIsPlaying(true);
            }}
          >
            ▶ Play Game
          </button>
        </div>
      )}

      <div className={`game ${!isPlaying ? "blur" : ""}`}>

        {/* CHARACTER */}
        <div ref={characterRef} className="character run">
          <img src={avatar} className="face" />
          <div className="body"></div>
          <div className="leg left"></div>
          <div className="leg right"></div>
        </div>

        {/* GHOSTS */}
        <div className={`ghost ${isPlaying ? "move delay0" : ""}`}></div>
        <div className={`ghost ${isPlaying ? "move delay1" : ""}`}></div>
        <div className={`ghost ${isPlaying ? "move delay2" : ""}`}></div>
        <div className={`ghost ${isPlaying ? "move delay3" : ""}`}></div>

      </div>
    </div>
  );
}

export default Game;