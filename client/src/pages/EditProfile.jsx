import { useState } from "react";
import axios from "axios";

function EditProfile({ user, onProfileUpdated, onBack }) {
  const [formData, setFormData] = useState({
    name: user.name || "",
    college: user.college || "",
    branch: user.branch || "",
    year: user.year || "",
    bio: user.bio || "",
    skills: user.skills ? user.skills.join(", ") : "",
    github: user.github || "",
    linkedin: user.linkedin || "",
    profileImage: user.profileImage || "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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
      const updatedData = {
        ...formData,
        year: Number(formData.year),
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== ""),
      };

      const response = await axios.put(
        `http://localhost:5000/api/profile/${user.id}`,
        updatedData
      );

      const updatedUser = response.data.user;

      // Update localStorage
      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      setMessage("Profile updated successfully!");

      // Update App state
      onProfileUpdated(updatedUser);

    } catch (error) {
      console.error("PROFILE UPDATE ERROR:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-profile-page">

      <nav className="navbar">
        <div className="logo">
          Campus<span>Connect</span>
        </div>

        <button
          className="login-btn"
          onClick={onBack}
        >
          Back
        </button>
      </nav>

      <main className="edit-profile-container">

        <div className="edit-profile-header">
          <p className="section-label">
            PROFILE SETTINGS
          </p>

          <h1>
            Edit your profile
          </h1>

          <p>
            Tell other students a little more about yourself.
          </p>
        </div>

        <form
          className="edit-profile-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>College</label>

            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Branch</label>

            <input
              type="text"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Year</label>

            <input
              type="number"
              name="year"
              min="1"
              max="6"
              value={formData.year}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Bio</label>

            <textarea
              name="bio"
              placeholder="Tell other students about yourself..."
              value={formData.bio}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-group full-width">
            <label>Skills</label>

            <input
              type="text"
              name="skills"
              placeholder="React, JavaScript, Python, MongoDB"
              value={formData.skills}
              onChange={handleChange}
            />

            <small>
              Separate skills with commas.
            </small>
          </div>

          <div className="form-group">
            <label>GitHub</label>

            <input
              type="url"
              name="github"
              placeholder="https://github.com/..."
              value={formData.github}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>LinkedIn</label>

            <input
              type="url"
              name="linkedin"
              placeholder="https://linkedin.com/in/..."
              value={formData.linkedin}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Profile Image URL</label>

            <input
              type="url"
              name="profileImage"
              placeholder="https://..."
              value={formData.profileImage}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="primary-btn save-profile-btn"
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : "Save Profile"}
          </button>

          {message && (
            <p className="register-message">
              {message}
            </p>
          )}

        </form>

      </main>

    </div>
  );
}

export default EditProfile;