
import "./App.css";

function App() {
  return (
    <div className="website">
      <nav className="navbar">
        <a href="#" className="logo">
          MUSCLE<span>FITNESS</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#membership">Membership</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#membership" className="nav-button">
          JOIN NOW
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">MEGENAGNA · ADDIS ABABA</p>

            <h1>
              BUILD YOUR
              <br />
              <span>STRONGER</span>
              <br />
              SELF.
            </h1>

            <p className="hero-description">
              Push your limits. Build your strength. Become the
              strongest version of yourself with Muscle Fitness Gym.
            </p>

            <div className="hero-buttons">
              <a href="#membership" className="primary-button">
                EXPLORE MEMBERSHIP
              </a>
              <a href="#about" className="secondary-button">
                DISCOVER MORE
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>STRENGTH · DISCIPLINE · RESULTS</span>
            <span>01 / 05</span>
          </div>
        </section>

        <section className="intro" id="about">
          <p className="eyebrow">WELCOME TO MUSCLE FITNESS</p>
          <h2>
            YOUR JOURNEY.
            <span> YOUR STRENGTH.</span>
          </h2>
          <p>
            A fitness space designed to help you work toward your
            personal goals. Start your journey and make every
            workout count.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
