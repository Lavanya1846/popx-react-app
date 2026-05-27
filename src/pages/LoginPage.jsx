import "../style/LoginPage.css";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/account");
  };

  return (
    <div className="app-container">
      <div className="login-container">
        <h1 className="login-title">
          Signin to your <br /> PopX account
        </h1>

        <p className="login-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="input-group">
          <label className="input-label">Email Address</label>

          <input
            type="email"
            placeholder="Enter email address"
            className="input-field"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>

          <input
            type="password"
            placeholder="Enter password"
            className="input-field"
          />
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginPage;