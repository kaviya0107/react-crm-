import "./../styles/SignUp.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  FaGoogle,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";

import userIcon from "../assets/icons/user.svg";
import emailIcon from "../assets/icons/email.svg";
import lockIcon from "../assets/icons/lock.svg";

import signupImage from "../assets/signin-image.png";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignUp = () => {
    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account Created Successfully!");
    navigate("/register-company");
  };

  return (
    <div className="signup-container">
      <div className="signup-card">

        {/* LEFT SIDE */}
        <div className="signup-left">

          <h1>Welcome to our CRM.</h1>
          <h2>Sign Up to getting started.</h2>

          <p className="signup-subtitle">
            Enter your details to proceed further
          </p>

          {/* Full Name */}
          <div className="form-group">
            <label>Full name</label>

            <div className="input-group">
              <input
                type="text"
                placeholder=""
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <img
                src={userIcon}
                alt="User"
                className="input-icon"
              />
            </div>
          </div>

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
                alt="Lock"
                className="input-icon"
              />
            </div>
          </div>

          <label className="checkbox-container">
  <input type="checkbox" />
  <span className="checkmark"></span>
  <span className="checkbox-text">
    I agree with terms & conditions
  </span>
</label>

          {/* Buttons */}
          <div className="btn-row">
            <button
              className="signup-btn"
              onClick={handleSignUp}
            >
              Sign Up
            </button>

            <Link to="/">
              <button className="signin-btn">
                Sign In
              </button>
            </Link>
          </div>

          {/* Social Login */}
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

        {/* RIGHT SIDE */}
        <div className="signup-right">
          <img
            src={signupImage}
            alt="Signup Illustration"
          />
        </div>

      </div>
    </div>
  );
}

export default SignUp;