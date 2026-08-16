import { useState } from "react";
import axios from "axios";

function Login({ onLogin, onRegister }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setMessage("Login successful!");

      onLogin(response.data.user);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT BRAND PANEL */}

      <div className="auth-brand-panel">

        <div className="auth-brand-content">

          <div className="auth-brand-logo">
            Campus<span>Connect</span>
          </div>

          <div className="auth-brand-copy">

            <span className="auth-pill">
              🌐 STUDENT NETWORK
            </span>

            <h1>
              Your campus.
              <br />
              <span>Your network.</span>
            </h1>

            <p>
              Connect with students, discover
              opportunities and build meaningful
              communities beyond your college.
            </p>

          </div>

          <div className="auth-network-preview">

            <div className="auth-preview-header">
              <span>Student Network</span>

              <span className="auth-live">
                <i></i> Live
              </span>
            </div>

            <div className="auth-person">

              <div className="auth-person-avatar">
                A
              </div>

              <div>
                <strong>
                  Aditya Sharma
                </strong>

                <span>
                  Computer Science • RVCE
                </span>
              </div>

              <div className="auth-person-dot">
                ✓
              </div>

            </div>

            <div className="auth-person">

              <div className="auth-person-avatar second">
                P
              </div>

              <div>
                <strong>
                  Priya Nair
                </strong>

                <span>
                  Information Science • PESU
                </span>
              </div>

              <div className="auth-person-dot">
                ✓
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* RIGHT FORM */}

      <div className="auth-form-panel">

        <div className="auth-form-wrapper">

          <div className="auth-mobile-logo">
            Campus<span>Connect</span>
          </div>

          <div className="auth-heading">

            <span className="auth-small-label">
              WELCOME BACK
            </span>

            <h2>
              Sign in to your account
            </h2>

            <p>
              Continue building your network
              beyond your campus.
            </p>

          </div>


          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}

            <div className="auth-input-group">

              <label>
                Email address
              </label>

              <div className="auth-input-wrapper">

                <span className="auth-input-icon">
                  @
                </span>

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="auth-input-group">

              <div className="auth-label-row">

                <label>
                  Password
                </label>

                <span className="auth-forgot">
                  Forgot password?
                </span>

              </div>

              <div className="auth-input-wrapper">

                <span className="auth-input-icon">
                  •
                </span>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="auth-spinner"></span>
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <span>→</span>
                </>
              )}
            </button>


            {/* MESSAGE */}

            {message && (
              <div className="auth-message">
                {message}
              </div>
            )}

          </form>


          <div className="auth-divider">
            <span>CampusConnect</span>
          </div>


         <p className="login-text">
  Don't have an account?{" "}
  <span onClick={onRegister}>
    Create one
  </span>
</p>


          <p className="auth-footer">
            By continuing, you agree to use
            CampusConnect responsibly.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;