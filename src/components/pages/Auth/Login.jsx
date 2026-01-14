import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import "../../../assets/style/Login.css";
import logo from "../../../assets/parnetLOGO.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    let user = null;

    // 🔹 Mock role-based users (frontend only)
    if (email === "owner@test.com")
      user = { name: "Owner", role: "OWNER" };
    else if (email === "admin@test.com")
      user = { name: "Admin", role: "ADMIN" };
    else if (email === "emp@test.com")
      user = { name: "Employee", role: "EMPLOYEE" };

    // Validate password
    if (user && password === "12345") {
      localStorage.setItem("token", "dummy-token");
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);

      // Redirect based on role
      if (user.role === "EMPLOYEE") {
        navigate("/employee");
      } else {
        navigate("/admin"); 
      }
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <img src={logo} alt="Company Logo" className="company-logo" />

      <form className="login-card" onSubmit={handleLogin}>
        <h2>Login</h2>
        <p className="subtitle">Welcome back</p>

        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="forgot-password">
          <span onClick={() => alert("Password reset flow coming soon!")}>
            Forgot password?
          </span>
        </div>

        <button className="login-btn" type="submit">
          Login
        </button>

        <div className="hint">
          <small>
            Demo password: <b>12345</b>
          </small>
        </div>
      </form>
    </div>
  );
};

export default Login;
