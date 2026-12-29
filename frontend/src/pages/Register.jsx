
import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration UI is working!");
  };

  return (
    <div className="auth-page">

      <div className="auth-card register-card">

        <Link to="/" className="auth-logo">
          Career<span>Connect</span>
        </Link>

        <div className="auth-heading">
          <h1>Create Account</h1>
          <p>Join us and discover exciting career opportunities.</p>
        </div>

        <form onSubmit={handleRegister}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                minLength="6"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              minLength="6"
              required
            />
          </div>

          <label className="terms-check">
            <input type="checkbox" required />
            I agree to the Terms and Conditions
          </label>

          <button type="submit" className="auth-submit">
            Create My Account
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Register;
