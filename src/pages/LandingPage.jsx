import { useNavigate } from "react-router-dom";
import "../style/LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <div className="landing-wrapper">
        <div>
          <h1 className="landing-title">Welcome to PopX</h1>

          <p className="landing-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;