import { useState } from "react";
import axios from "axios";

function Register({ onLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    branch: "",
    year: "",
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
        "http://localhost:5000/api/auth/register",
        {
          ...formData,
          year: Number(formData.year),
        }
      );

      setMessage(
        response.data.message ||
          "Account created successfully!"
      );

      setFormData({
        name: "",
        email: "",
        password: "",
        college: "",
        branch: "",
        year: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT BRAND PANEL */}

      <div className="auth-brand-panel register-brand">

        <div className="auth-brand-content">

          <div className="auth-brand-logo">
            Campus<span>Connect</span>
          </div>

          <div className="auth-brand-copy">

            <span className="auth-pill">
              ✦ JOIN THE COMMUNITY
            </span>

            <h1>
              Meet people.
              <br />
              <span>Build together.</span>
            </h1>

            <p>
              Your college is only the beginning.
              Discover talented students,
              opportunities and communities
              across campuses.
            </p>

          </div>


          {/* STATS */}

          <div className="auth-stats">

            <div>
              <strong>
                10K+
              </strong>

              <span>
                Students
              </span>
            </div>

            <div>
              <strong>
                500+
              </strong>

              <span>
                Colleges
              </span>
            </div>

            <div>
              <strong>
                1K+
              </strong>

              <span>
                Opportunities
              </span>
            </div>

          </div>


          <div className="auth-quote">

            <span>
              "
            </span>

            <p>
              The best opportunities often
              begin with one connection.
            </p>

          </div>

        </div>

      </div>


      {/* RIGHT FORM */}

      <div className="auth-form-panel">

        <div className="auth-form-wrapper register-wrapper">

          <div className="auth-mobile-logo">
            Campus<span>Connect</span>
          </div>


          <div className="auth-heading">

            <span className="auth-small-label">
              GET STARTED
            </span>

            <h2>
              Create your account
            </h2>

            <p>
              Join students from colleges
              across the country.
            </p>

          </div>


          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* NAME + EMAIL */}

            <div className="auth-two-column">

              <div className="auth-input-group">

                <label>
                  Full name
                </label>

                <div className="auth-input-wrapper">

                  <span className="auth-input-icon">
                    ◉
                  </span>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              <div className="auth-input-group">

                <label>
                  Email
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

            </div>


            {/* PASSWORD */}

            <div className="auth-input-group">

              <label>
                Password
              </label>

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
                  placeholder="Minimum 6 characters"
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


            {/* COLLEGE */}

            <div className="auth-input-group">

              <label>
                College
              </label>

              <div className="auth-input-wrapper">

                <span className="auth-input-icon">
                  ◆
                </span>

                <input
                  type="text"
                  name="college"
                  placeholder="Your college name"
                  value={formData.college}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* BRANCH */}

            <div className="auth-input-group">

              <label>
                Branch / Department
              </label>

              <div className="auth-input-wrapper">

                <span className="auth-input-icon">
                  #
                </span>

                <input
                  type="text"
                  name="branch"
                  placeholder="e.g. Information Science"
                  value={formData.branch}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* YEAR */}

            <div className="auth-input-group">

              <label>
                Current year
              </label>

              <div className="auth-input-wrapper">

                <span className="auth-input-icon">
                  ◷
                </span>

                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select your year
                  </option>

                  <option value="1">
                    1st Year
                  </option>

                  <option value="2">
                    2nd Year
                  </option>

                  <option value="3">
                    3rd Year
                  </option>

                  <option value="4">
                    4th Year
                  </option>

                </select>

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
                  Creating account...
                </>
              ) : (
                <>
                  Create account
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
  Already have an account?{" "}
  <span onClick={onLogin}>
    Log in
  </span>
</p>


          <p className="auth-footer">
            Your information is used only to
            create your CampusConnect profile.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;