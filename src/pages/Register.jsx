
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Headset, User, Mail, Lock, UserPlus } from "lucide-react";
import { useApp } from "../context/AppContext";

function Register() {
  const { register } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Customer",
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

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = register(
      formData.name.trim(),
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
          <h4>Create Your Account</h4>
          <p>Register to get started with SupportPro.</p>
        </div>

        {error && (
          <div className="alert alert-danger py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>

            <div className="auth-input">
              <User size={18} />

              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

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
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Confirm Password</label>

            <div className="auth-input">
              <Lock size={18} />

              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label">Register As</label>

            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="Customer">Customer</option>
              <option value="Agent">Support Agent</option>
              <option value="Admin">Administrator</option>
            </select>

            <small className="text-muted">
              Role selection is simulated for this frontend assignment.
            </small>
          </div>

          <button type="submit" className="btn auth-submit w-100">
            <UserPlus size={18} className="me-2" />
            Create Account
          </button>
        </form>

        <div className="auth-switch">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
