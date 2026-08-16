import { useState } from "react";
import axios from "axios";

function AddOpportunity({ user, onBack, onCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "Internship",
    organization: "",
    link: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

  const createdBy = user?.id || user?._id;

  console.log("USER:", user);
  console.log("CREATED BY:", createdBy);
  console.log("FORM DATA:", formData);

  if (!createdBy) {
    setMessage("User information is missing. Please log in again.");
    setLoading(false);
    return;
  }

  try {
    const payload = {
  title: formData.title,
  description: formData.description,
  type: formData.type,
  organization: formData.organization,
   link: formData.link,
  deadline: formData.deadline,
    createdBy: createdBy,
};

    console.log("SENDING PAYLOAD:", payload);

    console.log("USER OBJECT:", user);
console.log("CREATED BY:", createdBy);
console.log("FINAL PAYLOAD:", payload);
    const response = await axios.post(
      "http://localhost:5000/api/opportunities",
      payload
    );

    console.log("CREATE RESPONSE:", response.data);

    setMessage(
      response.data.message ||
        "Opportunity created successfully!"
    );

    if (onCreated) {
      onCreated();
    }

    setFormData({
      title: "",
      description: "",
      type: "Internship",
      organization: "",
      link: "",
      deadline: "",
    });

  } catch (error) {
    console.error("CREATE OPPORTUNITY ERROR:", error);

    console.log(
      "SERVER RESPONSE:",
      error.response?.data
    );

    setMessage(
      error.response?.data?.message ||
        "Failed to create opportunity."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="add-opportunity-page">

      {/* NAVBAR */}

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


      <main className="add-opportunity-container">

        {/* HEADER */}

        <div className="add-opportunity-header">

          <p className="section-label">
            CAMPUSCONNECT
          </p>

          <h1>
            Share an <span>Opportunity</span>
          </h1>

          <p>
            Help fellow students discover internships,
            hackathons and events.
          </p>

        </div>


        {/* FORM */}

        <form
          className="add-opportunity-form"
          onSubmit={handleSubmit}
        >

          {/* TITLE */}

          <div className="form-group">

            <label>
              Opportunity Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Frontend Developer Internship"
              value={formData.title}
              onChange={handleChange}
              required
            />

          </div>


          {/* ORGANIZATION */}

          <div className="form-group">

            <label>
              Organization
            </label>

            <input
              type="text"
              name="organization"
              placeholder="Company or organization name"
              value={formData.organization}
              onChange={handleChange}
              required
            />

          </div>


          {/* TYPE */}

          <div className="form-group">

            <label>
              Type
            </label>

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
            >

              <option value="Internship">
                Internship
              </option>

              <option value="Hackathon">
                Hackathon
              </option>

              <option value="Workshop">
                Workshop
              </option>

              <option value="Event">
                Event
              </option>

              <option value="Other">
                Other
              </option>

            </select>

          </div>


          {/* DEADLINE */}

          <div className="form-group">

            <label>
              Application Deadline
            </label>

            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
            />

          </div>


          {/* APPLICATION LINK */}

          <div className="form-group">

            <label>
              Application Link
            </label>

            <input
              type="url"
              name="link"
              placeholder="https://example.com/apply"
              value={formData.link}
              onChange={handleChange}
              required
            />

          </div>


          {/* DESCRIPTION */}

          <div className="form-group full-width">

            <label>
              Description
            </label>

            <textarea
              name="description"
              placeholder="Describe the opportunity, requirements, eligibility, etc."
              value={formData.description}
              onChange={handleChange}
              rows="6"
              required
            />

          </div>


          {/* SUBMIT */}

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading
              ? "Publishing..."
              : "Publish Opportunity 🚀"}
          </button>


          {/* MESSAGE */}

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

export default AddOpportunity;