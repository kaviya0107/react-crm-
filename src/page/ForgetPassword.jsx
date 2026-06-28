import "./../styles/ForgetPassword.css";
import { useState } from "react";

import {
  FaGoogle,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";

import recoverImage from "../assets/recover-image.png";

import emailIcon from "../assets/icons/email.svg";

function ForgetPassword() {
  const [email, setEmail] = useState("");

  const handleRecover = () => {
    alert("Recovery Link Sent!");
  };

  return (
    <div className="recover-container">
      <div className="recover-card">

        {/* LEFT SECTION */}

        <div className="recover-left">

          <h1>Lost your password?</h1>

          <h2>Enter your details to recover.</h2>

          <p className="recover-subtitle">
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

          {/* Recover Button */}

          <button
            className="recover-btn"
            onClick={handleRecover}
          >
            Recover
          </button>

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

        {/* RIGHT SECTION */}

        <div className="recover-right">

          <img
            src={recoverImage}
            alt="Recover Password"
          />

        </div>

      </div>
    </div>
  );
}

export default ForgetPassword;