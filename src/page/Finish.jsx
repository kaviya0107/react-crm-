import "./../styles/Finish.css";
import { useState } from "react";

import emailIcon from "../assets/icons/email.svg";
import finishImage from "../assets/finish-image.png";

function Finish() {
  const [email, setEmail] = useState("");

  const handleFinish = () => {
    alert("Registration Completed Successfully!");
  };

  return (
    <div className="finish-container">
      <div className="finish-card">

        <div className="finish-left">

          <h1>Registration complete.</h1>

          <h2>Subscribe to our newsletters.</h2>

          <p className="finish-subtitle">
            Now you can setup your projects and teams
          </p>

          <div className="form-group">

            <label className="field-label">
              Email
            </label>

            <div className="input-group">
              <input
                type="email"
                placeholder="Start typing..."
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

          <button
            className="finish-btn"
            onClick={handleFinish}
          >
            Finish
          </button>

        </div>

        <div className="finish-right">
          <img
            src={finishImage}
            alt="Finish Illustration"
          />
        </div>

      </div>
    </div>
  );
}

export default Finish;