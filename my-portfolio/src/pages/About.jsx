function About() {
  return (
    <section className="about">

      <h1 className="about-title">About Me</h1>

      <div className="about-wrapper">

        {/* LEFT SIDE */}
        <div className="about-text">

          <h2>👋 Who Am I?</h2>

          <p>
            I'm <span>Armaan Jain</span>, a final-year student passionate about 
            <span> AI, game development</span>, and modern web technologies.
          </p>

          <p>
            I enjoy building intelligent systems and interactive experiences —
            combining creativity with technology to create something impactful.
          </p>

          <h2>🎯 What I Do</h2>

          <ul>
            <li>⚡ Build AI-powered applications</li>
            <li>🎮 Develop interactive games</li>
            <li>🌐 Create modern web apps</li>
          </ul>

        </div>

        {/* RIGHT SIDE */}
        <div className="about-skills">

          <h2>🚀 Skills</h2>

          <div className="skills">
            <div>Python</div>
            <div>React</div>
            <div>Machine Learning</div>
            <div>Game Dev</div>
            <div>JavaScript</div>
            <div>Automation</div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;