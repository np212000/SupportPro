
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Headset, Mail, Lock, LogIn } from "lucide-react";
import { useApp } from "../context/AppContext";

function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "Admin",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = login(
      formData.email.trim(),
      formData.password,
      formData.role
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <Headset size={28} />
          </div>

          <h3>SupportPro</h3>
          <p>Helpdesk Management System</p>
        </div>

        <div className="auth-heading">
          <h4>Welcome Back!</h4>
          <p>Sign in to access your workspace.</p>
        </div>

        {error && (
          <div className="alert alert-danger py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>

            <div className="auth-input">
              <Mail size={18} />

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>

            <div className="auth-input">
              <Lock size={18} />

              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label">Login As</label>

            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="Admin">Administrator</option>
              <option value="Agent">Support Agent</option>
              <option value="Customer">Customer</option>
            </select>
          </div>

          <button type="submit" className="btn auth-submit w-100">
            <LogIn size={18} className="me-2" />
            Sign In
          </button>
        </form>

        <div className="auth-demo">
          <h6>Demo Login Credentials</h6>

          <p>
            <strong>Admin:</strong> admin@supportpro.com / Admin123
          </p>

          <p>
            <strong>Agent:</strong> agent@supportpro.com / Agent123
          </p>

          <p>
            <strong>Customer:</strong> customer@supportpro.com / Customer123
          </p>
        </div>

        <div className="auth-switch">
          Don't have an account? <Link to="/register">Create Account</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
