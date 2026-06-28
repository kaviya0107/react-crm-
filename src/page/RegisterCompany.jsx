import "./../styles/RegisterCompany.css";
import { useNavigate } from "react-router-dom";

import companyIcon from "../assets/icons/company.svg";
import peopleIcon from "../assets/icons/people.svg";
import phoneIcon from "../assets/icons/phone.svg";

import { IoChevronDown } from "react-icons/io5";

import companyImage from "../assets/company-image.png";

function RegisterCompany() {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate("/registration-success");
  };

  const handleCancel = () => {
    navigate("/signup");
  };

  return (
    <div className="company-container">
      <div className="company-card">

        <div className="company-left">

          <h1>Welcome to our CRM.</h1>
          <h2>Sign Up to getting started.</h2>

          <p className="company-subtitle">
            Enter your details to proceed further
          </p>

          <div className="form-group">

            <label className="field-label">
              Company name
            </label>

            <div className="input-group">
              <input
                type="text"
                placeholder=""
              />

              <img
                src={companyIcon}
                alt="Company"
                className="input-icon"
              />

            </div>

          </div>

          <div className="form-group">

            <label className="field-label">
              Employees
            </label>

            <div className="input-group">
              <input
                type="text"
                placeholder=""
              />

              <img
                src={peopleIcon}
                alt="Employees"
                className="input-icon"
              />

            </div>

          </div>

          <div className="form-group">

            <label className="field-label">
              Business
            </label>

            <div className="input-group">
              <input
                type="text"
                placeholder="Select business type"
              />

              <IoChevronDown className="input-icon dropdown-icon" />

            </div>

          </div>

          <div className="form-group">

            <label className="field-label">
              Phone
            </label>

            <div className="input-group">
              <input
                type="text"
                placeholder="Start typing..."
              />

              <img
                src={phoneIcon}
                alt="Phone"
                className="input-icon"
              />

            </div>

          </div>

          <div className="btn-row">

            <button
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              className="next-btn"
              onClick={handleNext}
            >
              Next
            </button>

          </div>

        </div>

        <div className="company-right">

          <img
            src={companyImage}
            alt="Company Registration"
          />

        </div>

      </div>
    </div>
  );
}

export default RegisterCompany;