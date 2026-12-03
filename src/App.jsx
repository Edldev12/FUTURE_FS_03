
import "./App.css";
import { useState } from "react";
const programs = [
  {
    id: 1,
    number: "01",
    title: "Strength Training",
    description:
      "Build muscle, develop strength, and improve your overall physical performance.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800",
  },
  {
    id: 2,
    number: "02",
    title: "Personal Training",
    description:
      "Get focused workout guidance and a training approach built around your goals.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
  },
  {
    id: 3,
    number: "03",
    title: "Cardio Training",
    description:
      "Improve your endurance, stay active, and challenge yourself with cardio workouts.",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800",
  },
  {
    id: 4,
    number: "04",
    title: "Group Fitness",
    description:
      "Stay motivated and enjoy exercising with others in an energetic environment.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
  },
];

const trainers = [
  {
    id: 1,
    number: "01",
    name: "STRENGTH COACH",
    specialty: "Strength & Muscle Building",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800",
  },
  {
    id: 2,
    number: "02",
    name: "PERSONAL COACH",
    specialty: "Personal Fitness Training",
    image:
      "https://images.unsplash.com/photo-1549476464-37392f717541?w=800",
  },
  {
    id: 3,
    number: "03",
    name: "FITNESS COACH",
    specialty: "Cardio & Conditioning",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800",
  },
];

const memberships = [
  {
    id: 1,
    name: "BASIC",
    price: "1,500",
    duration: "per month",
    description: "A simple start to your fitness journey.",
    features: [
      "Gym equipment access",
      "Basic workout guidance",
      "Locker room access",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "STANDARD",
    price: "2,500",
    duration: "per month",
    description: "Everything you need for consistent progress.",
    features: [
      "All Basic benefits",
      "Cardio and strength training",
      "Group fitness sessions",
      "Progress tracking",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "PREMIUM",
    price: "4,000",
    duration: "per month",
    description: "A more personalized fitness experience.",
    features: [
      "All Standard benefits",
      "Personal training sessions",
      "Priority workout guidance",
      "Personal fitness plan",
    ],
    popular: false,
  },
];

function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setFormSubmitted(true);
    event.target.reset();
  }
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
          <a href="#trainers">Trainers</a>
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

        <section className="programs" id="programs">
          <div className="programs-heading">
            <div>
              <p className="eyebrow">TRAIN WITH PURPOSE</p>
              <h2>
                OUR FITNESS <span>PROGRAMS</span>
              </h2>
            </div>

            <p className="programs-subtitle">
              Find your focus. Choose your challenge. Make every
              workout count.
            </p>
          </div>

          <div className="programs-grid">
            {programs.map((program) => (
              <article className="program-card" key={program.id}>
                <div className="program-image">
                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                  />
                  <span className="program-number">
                    {program.number}
                  </span>
                </div>

                <div className="program-info">
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <a href="#contact" className="program-link">
                    LEARN MORE <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="trainers" id="trainers">
          <div className="trainers-heading">
            <div>
              <p className="eyebrow">MEET THE TEAM</p>
              <h2>
                TRAIN WITH <span>EXCELLENCE</span>
              </h2>
            </div>

            <p className="trainers-subtitle">
              Find motivation, build confidence, and work toward
              your fitness goals with the right guidance.
            </p>
          </div>

          <div className="trainers-grid">
            {trainers.map((trainer) => (
              <article className="trainer-card" key={trainer.id}>
                <div className="trainer-image">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    loading="lazy"
                  />

                  <span className="trainer-number">
                    {trainer.number}
                  </span>
                </div>

                <div className="trainer-info">
                  <h3>{trainer.name}</h3>
                  <p>{trainer.specialty}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="membership" id="membership">
          <div className="membership-heading">
            <p className="eyebrow">INVEST IN YOURSELF</p>
            <h2>
              CHOOSE YOUR <span>MEMBERSHIP</span>
            </h2>
            <p>
              Find the right plan for your goals and start building
              a stronger version of yourself.
            </p>
          </div>

          <div className="membership-grid">
            {memberships.map((plan) => (
              <article
                className={`membership-card ${plan.popular ? "popular" : ""
                  }`}
                key={plan.id}
              >
                {plan.popular && (
                  <span className="popular-label">MOST POPULAR</span>
                )}

                <h3>{plan.name}</h3>
                <p className="membership-description">
                  {plan.description}
                </p>

                <div className="membership-price">
                  <span className="currency">ETB</span>
                  <strong>{plan.price}</strong>
                </div>

                <p className="membership-duration">{plan.duration}</p>

                <div className="membership-divider"></div>

                <ul>
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <span>✓</span> {feature}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="membership-button">
                  CHOOSE PLAN
                </a>
              </article>
            ))}
          </div>
        </section>
        <section className="contact" id="contact">
          <div className="contact-heading">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>
              START YOUR <span>FITNESS JOURNEY</span>
            </h2>
            <p>
              Have questions about our programs or membership plans?
              Send us a message.
            </p>
          </div>

          <div className="contact-container">
            <div className="contact-info">
              <h3>LET'S CONNECT</h3>
              <p>
                We're ready to help you take the next step toward
                your fitness goals.
              </p>

              <div className="contact-detail">
                <span>LOCATION</span>
                <p>Megenagna, Addis Ababa, Ethiopia</p>
              </div>

              <div className="contact-detail">
                <span>GYM</span>
                <p>Muscle Fitness Gym</p>
              </div>

              <div className="contact-detail">
                <span>VISIT US</span>
                <p>Come and explore your fitness journey with us.</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>SEND US A MESSAGE</h3>

              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Enter your name"
                required
              />

              <label htmlFor="contact-email">Your Email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="Enter your email"
                required
              />

              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

              <button type="submit" className="contact-submit">
                SEND MESSAGE
              </button>

              {formSubmitted && (
                <p className="form-success">
                  Thank you! Your demo message has been submitted.
                </p>
              )}
            </form>
          </div>
        </section>

      </main>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <a href="#home" className="logo">
              MUSCLE<span>FITNESS</span>
            </a>

            <p>
              Build your strength, improve your fitness, and become
              the strongest version of yourself.
            </p>

            <span className="footer-location">
              MEGENAGNA · ADDIS ABABA, ETHIOPIA
            </span>
          </div>

          <div className="footer-links">
            <h3>QUICK LINKS</h3>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#trainers">Trainers</a>
            <a href="#membership">Membership</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h3>GET IN TOUCH</h3>
            <p>Megenagna, Addis Ababa</p>
            <a href="#contact">Send us a message</a>
            <a href="#membership">Explore Membership</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Muscle Fitness Gym. All rights
            reserved.
          </p>

          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
