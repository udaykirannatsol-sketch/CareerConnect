
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">

        <h2>
          Career<span>Connect</span>
        </h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <a href="#companies">Companies</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">

          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="signup-btn">
            Sign Up
          </Link>

        </div>

      </nav>

      {/* Hero Section */}
      <section className="hero">

        <p className="tagline">
          YOUR CAREER STARTS HERE
        </p>

        <h1>
          Find Your <span>Dream Job</span>
          <br />
          Build Your Future
        </h1>

        <p className="hero-description">
          Discover thousands of job opportunities
          and take the next step in your career.
        </p>

        <Link to="/jobs" className="signup-btn">
          Explore Jobs
        </Link>

      </section>

      {/* CTA */}
      <section className="cta" id="companies">
        <h2>Ready to Find Your Dream Job?</h2>
        <p>Join CareerConnect and explore new opportunities.</p>
        <Link to="/register" className="signup-btn">
          Get Started
        </Link>
      </section>

      {/* Footer */}
      <footer id="about">
        <h2>
          Career<span>Connect</span>
        </h2>

        <p>Connecting Talent With Opportunity.</p>

        <p>© 2026 CareerConnect. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
