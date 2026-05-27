import "../style/SignupPage.css";
import { useNavigate } from "react-router-dom";

function SignupPage() {
  const navigate = useNavigate();

  const handleCreate = () => {
    navigate("/account");
  };

  return (
    <div className="app-container">
      <div className="signup-container">
        <h1 className="signup-title">
          Create your <br /> PopX account
        </h1>

        <div className="signup-group">
          <label className="signup-label">Full Name*</label>
          <input
            type="text"
            placeholder="Marry Doe"
            className="signup-input"
          />
        </div>

        <div className="signup-group">
          <label className="signup-label">Phone number*</label>
          <input
            type="text"
            placeholder="Marry Doe"
            className="signup-input"
          />
        </div>

        <div className="signup-group">
          <label className="signup-label">Email address*</label>
          <input
            type="email"
            placeholder="Marry Doe"
            className="signup-input"
          />
        </div>

        <div className="signup-group">
          <label className="signup-label">Password*</label>
          <input
            type="password"
            placeholder="Marry Doe"
            className="signup-input"
          />
        </div>

        <div className="signup-group">
          <label className="signup-label">Company name</label>
          <input
            type="text"
            placeholder="Marry Doe"
            className="signup-input"
          />
        </div>

        <div className="radio-group">
          <p>Are you an Agency?*</p>

          <div className="radio-options">
            <label>
              <input type="radio" name="agency" /> Yes
            </label>

            <label>
              <input type="radio" name="agency" /> No
            </label>
          </div>
        </div>

        <button className="create-btn" onClick={handleCreate}>
          Create Account
        </button>
      </div>
    </div>
  );
}

export default SignupPage;