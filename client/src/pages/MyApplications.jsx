import { useEffect, useState } from "react";
import axios from "axios";

function MyApplications({ user, onBack }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // ==========================================
  // FETCH MY APPLICATIONS
  // ==========================================

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const userId = user?.id || user?._id;

      if (!userId) {
        setError("User information is missing.");
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/applications/my/${userId}`
      );

      setApplications(response.data);
    } catch (error) {
      console.error(
        "FETCH MY APPLICATIONS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load your applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // ==========================================
  // WITHDRAW APPLICATION
  // ==========================================

  const withdrawApplication = async (
    applicationId
  ) => {
    const confirmWithdraw = window.confirm(
      "Are you sure you want to withdraw this application?"
    );

    if (!confirmWithdraw) {
      return;
    }

    try {
      setMessage("");

      const response = await axios.delete(
        `http://localhost:5000/api/applications/${applicationId}`
      );

      setMessage(
        response.data.message ||
          "Application withdrawn successfully."
      );

      fetchApplications();
    } catch (error) {
      console.error(
        "WITHDRAW APPLICATION ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
          "Unable to withdraw application."
      );
    }
  };

  // ==========================================
  // STATUS CLASS
  // ==========================================

  const getStatusClass = (status) => {
    if (status === "Accepted") {
      return "application-status accepted";
    }

    if (status === "Rejected") {
      return "application-status rejected";
    }

    return "application-status pending";
  };

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="opportunities-page">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          Campus<span>Connect</span>
        </div>

        <button
          className="login-btn"
          onClick={onBack}
        >
          Back to Dashboard
        </button>

      </nav>


      <main className="opportunities-container">

        {/* HEADER */}

        <div className="opportunities-header">

          <p className="section-label">
            CAMPUSCONNECT
          </p>

          <h1>
            My <span>Applications</span>
          </h1>

          <p>
            Track the opportunities you've
            applied for and monitor your
            application status.
          </p>

        </div>


        {/* MESSAGE */}

        {message && (
          <p className="register-message">
            {message}
          </p>
        )}


        {/* ERROR */}

        {error && (
          <p className="register-message">
            {error}
          </p>
        )}


        {/* LOADING */}

        {loading ? (

          <div className="empty-opportunities">

            <div className="feature-icon">
              📋
            </div>

            <h3>
              Loading applications...
            </h3>

          </div>

        ) : applications.length === 0 ? (

          /* EMPTY STATE */

          <div className="empty-opportunities">

            <div className="feature-icon">
              📋
            </div>

            <h3>
              No applications yet
            </h3>

            <p>
              When you apply for an opportunity,
              it will appear here.
            </p>

          </div>

        ) : (

          /* APPLICATION GRID */

          <div className="opportunities-grid">

            {applications.map(
              (application) => {

                const opportunity =
                  application.opportunity;

                return (

                  <div
                    className="opportunity-card"
                    key={application._id}
                  >

                    {/* TOP ROW */}

                    <div className="opportunity-top">

                      <span className="opportunity-type">
                        {opportunity?.type ||
                          "Opportunity"}
                      </span>

                      <span
                        className={getStatusClass(
                          application.status
                        )}
                      >
                        {application.status}
                      </span>

                    </div>


                    {/* TITLE */}

                    <h2>
                      {opportunity?.title ||
                        "Opportunity"}
                    </h2>


                    {/* ORGANIZATION */}

                    <h4>
                      {opportunity?.organization ||
                        "Organization"}
                    </h4>


                    {/* APPLICATION DATE */}

                    <div className="application-detail">

                      <span>
                        📅 Applied on
                      </span>

                      <strong>
                        {formatDate(
                          application.createdAt
                        )}
                      </strong>

                    </div>


                    {/* DEADLINE */}

                    {opportunity?.deadline && (

                      <div className="opportunity-deadline">

                        <span>
                          ⏰ Deadline
                        </span>

                        <strong>
                          {formatDate(
                            opportunity.deadline
                          )}
                        </strong>

                      </div>

                    )}


                    {/* STATUS MESSAGE */}

                    <div className="application-status-message">

                      {application.status ===
                        "Accepted" && (
                        <p>
                          🎉 Your application
                          has been accepted!
                        </p>
                      )}

                      {application.status ===
                        "Rejected" && (
                        <p>
                          This application was
                          not selected.
                        </p>
                      )}

                      {application.status ===
                        "Pending" && (
                        <p>
                          Your application is
                          currently under review.
                        </p>
                      )}

                    </div>


                    {/* ACTIONS */}

                    <div className="application-actions">

                      {opportunity?.applicationLink && (
  <a
    href={opportunity.applicationLink}
                          
                          target="_blank"
                          rel="noopener noreferrer"
                          className="primary-btn"
                        >
                          View Opportunity →
                        </a>

                      )}


                      {application.status ===
                        "Pending" && (

                        <button
                          className="secondary-btn"
                          onClick={() =>
                            withdrawApplication(
                              application._id
                            )
                          }
                        >
                          Withdraw
                        </button>

                      )}

                    </div>

                  </div>

                );
              }
            )}

          </div>

        )}

      </main>

    </div>
  );
}

export default MyApplications;