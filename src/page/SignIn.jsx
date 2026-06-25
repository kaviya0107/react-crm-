import "./../styles/SignIn.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import {
  FaEnvelope,
  FaLock,
  FaGoogle,
  FaFacebookF,
  FaTwitter
} from "react-icons/fa";

import loginImage from "../assets/login-image.png";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = () => {
    alert("Login Successful!");
  };

  return (
    <div className="signin-container">
      <div className="signin-card">

        <div className="signin-left">

          <h1>Welcome to our CRM.</h1>

          <h2>Sign In to see latest updates.</h2>

          <p className="signin-subtitle">
            Enter your details to proceed further
          </p>

          <label className="field-label">
            Email
          </label>

          <div className="input-group">
            <input
              type="email"
              placeholder=""
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <FaEnvelope className="input-icon" />
          </div>

          <label className="field-label">
            Password
          </label>

          <div className="input-group">
            <input
              type="password"
              placeholder="Start typing..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <FaLock className="input-icon" />
          </div>

          <div className="remember-row">
            <label className="remember-label">
              <input type="radio" />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="recover-link"
            >
              Recover password
            </Link>
          </div>

          <div className="btn-row">

            <button
              className="signin-btn-main"
              onClick={handleSignIn}
            >
              Sign In
            </button>

            <Link to="/signup">
              <button className="signup-btn-secondary">
                Sign Up
              </button>
            </Link>

          </div>

          <p className="social-text">
            Or sign in with
          </p>

          <div className="social-icons">
            <div>
    <FaTwitter />
  </div>

  <div>
    <FaGoogle />
  </div>

  <div>
    <FaFacebookF />
  </div>
</div>

        </div>

        <div className="signin-right">
          <img
            src={loginImage}
            alt="Login"
          />
        </div>

      </div>
    </div>
  );
}

export default SignIn;