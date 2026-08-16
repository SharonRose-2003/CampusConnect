import { useEffect, useState } from "react";
import axios from "axios";

function ConnectionRequests({ user, onBack }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const userId = user?.id || user?._id;

  // ==========================================
  // FETCH REQUESTS
  // ==========================================

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      if (!userId) {
        setError(
          "User information is missing. Please log in again."
        );
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/users/requests/${userId}`
      );

      setRequests(response.data);
    } catch (error) {
      console.error(
        "FETCH CONNECTION REQUESTS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load connection requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [userId]);


  // ==========================================
  // ACCEPT REQUEST
  // ==========================================

  const acceptConnectionRequest = async (
    requesterId
  ) => {
    try {
      setProcessingId(requesterId);
      setMessage("");
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/users/requests/accept",
        {
          userId: userId,
          requesterId: requesterId,
        }
      );

      setMessage(
        response.data.message ||
          "Connection request accepted."
      );

      // Remove accepted request from screen
      setRequests((currentRequests) =>
        currentRequests.filter(
          (request) => request._id !== requesterId
        )
      );

    } catch (error) {
      console.error(
        "ACCEPT CONNECTION ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to accept connection request."
      );
    } finally {
      setProcessingId(null);
    }
  };


  // ==========================================
  // REJECT REQUEST
  // ==========================================

  const rejectConnectionRequest = async (
    requesterId
  ) => {
    try {
      setProcessingId(requesterId);
      setMessage("");
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/users/requests/reject",
        {
          userId: userId,
          requesterId: requesterId,
        }
      );

      setMessage(
        response.data.message ||
          "Connection request rejected."
      );

      // Remove rejected request from screen
      setRequests((currentRequests) =>
        currentRequests.filter(
          (request) => request._id !== requesterId
        )
      );

    } catch (error) {
      console.error(
        "REJECT CONNECTION ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to reject connection request."
      );
    } finally {
      setProcessingId(null);
    }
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


      {/* MAIN */}

      <main className="opportunities-container">

        {/* HEADER */}

        <div className="opportunities-header">

          <p className="section-label">
            CAMPUSCONNECT NETWORK
          </p>

          <h1>
            Connection <span>Requests</span>
          </h1>

          <p>
            See students who want to connect
            with you.
          </p>

        </div>


        {/* SUCCESS MESSAGE */}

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
              🤝
            </div>

            <h3>
              Loading connection requests...
            </h3>

          </div>

        ) : requests.length === 0 ? (

          /* EMPTY STATE */

          <div className="empty-opportunities">

            <div className="feature-icon">
              🤝
            </div>

            <h3>
              No connection requests
            </h3>

            <p>
              When another student sends you
              a connection request, it will
              appear here.
            </p>

          </div>

        ) : (

          /* REQUEST CARDS */

          <div className="opportunities-grid">

            {requests.map((request) => {

              const isProcessing =
                processingId === request._id;

              return (
                <div
                  className="opportunity-card"
                  key={request._id}
                >

                  {/* AVATAR */}

                  <div className="student-avatar">
                    {request.name
                      ?.charAt(0)
                      .toUpperCase()}
                  </div>


                  {/* NAME */}

                  <h2>
                    {request.name}
                  </h2>


                  {/* BRANCH */}

                  <h4>
                    {request.branch ||
                      "Student"}
                  </h4>


                  {/* COLLEGE */}

                  <p className="opportunity-description">
                    🎓{" "}
                    {request.college ||
                      "College not available"}
                  </p>


                  {/* YEAR */}

                  <div className="opportunity-deadline">

                    <span>
                      Year
                    </span>

                    <strong>
                      {request.year || "N/A"}
                    </strong>

                  </div>


                  {/* ACTIONS */}

                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "20px",
                    }}
                  >

                    <button
                      className="primary-btn"
                      disabled={isProcessing}
                      onClick={() =>
                        acceptConnectionRequest(
                          request._id
                        )
                      }
                      style={{
                        flex: 1,
                        opacity:
                          isProcessing
                            ? 0.6
                            : 1,
                      }}
                    >
                      {isProcessing
                        ? "Processing..."
                        : "Accept"}
                    </button>


                    <button
                      className="secondary-btn"
                      disabled={isProcessing}
                      onClick={() =>
                        rejectConnectionRequest(
                          request._id
                        )
                      }
                      style={{
                        flex: 1,
                        opacity:
                          isProcessing
                            ? 0.6
                            : 1,
                      }}
                    >
                      Reject
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

        )}

      </main>

    </div>
  );
}

export default ConnectionRequests;