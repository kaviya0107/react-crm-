import "./../styles/SignIn.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import {
  FaGoogle,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";

import loginImage from "../assets/login-image.png";

import emailIcon from "../assets/icons/email.svg";
import lockIcon from "../assets/icons/lock.svg";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = () => {
    alert("Login Successful!");
  };

  return (
    <div className="signin-container">
      <div className="signin-card">

        {/* LEFT SECTION */}

        <div className="signin-left">

          <h1>Welcome to our CRM.</h1>

          <h2>Sign In to see latest updates.</h2>

          <p className="signin-subtitle">
            Enter your details to proceed further
          </p>

          {/* Email */}

          <div className="form-group">

            <label>Email</label>

            <div className="input-group">

              <input
                type="email"
                placeholder=""
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <img
                src={emailIcon}
                alt="Email"
                className="input-icon"
              />

            </div>

          </div>

          {/* Password */}

          <div className="form-group">

            <label>Password</label>

            <div className="input-group">

              <input
                type="password"
                placeholder="Start typing..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <img
                src={lockIcon}
                alt="Password"
                className="input-icon"
              />

            </div>

          </div>

          {/* Remember */}

          <div className="remember-row">

            <label className="checkbox-container">

              <input type="checkbox" />

              <span className="checkmark"></span>

              <span className="checkbox-text">
                Remember me
              </span>

            </label>

            <Link
              to="/forgot-password"
              className="recover-link"
            >
              Recover password
            </Link>

          </div>

          {/* Buttons */}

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

          {/* Social */}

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

        {/* RIGHT SECTION */}

        <div className="signin-right">

          <img
            src={loginImage}
            alt="Login Illustration"
          />

        </div>

      </div>
    </div>
  );
}

export default SignIn;