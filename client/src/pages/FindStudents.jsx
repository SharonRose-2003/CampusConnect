import { useEffect, useState } from "react";
import axios from "axios";

function FindStudents({ user, onBack }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = user?.id || user?._id;

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/users"
      );

      const otherStudents = response.data.filter(
        (student) => student.email !== user?.email
      );

      setStudents(otherStudents);
    } catch (error) {
      console.error("FETCH STUDENTS ERROR:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load students."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const sendConnectionRequest = async (targetUserId) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/connect",
        {
          userId,
          targetUserId,
        }
      );

      alert(response.data.message);
    } catch (error) {
      console.error("CONNECT ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Failed to send connection request."
      );
    }
  };

  return (
    <div className="opportunities-page">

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

        <div className="opportunities-header">

          <p className="section-label">
            CAMPUSCONNECT NETWORK
          </p>

          <h1>
            Find <span>Students</span>
          </h1>

          <p>
            Discover students from different
            colleges and connect with people
            who share your interests and goals.
          </p>

        </div>

        {error && (
          <p className="register-message">
            {error}
          </p>
        )}

        {loading ? (

          <div className="empty-opportunities">

            <div className="feature-icon">
              🎓
            </div>

            <h3>
              Finding students...
            </h3>

          </div>

        ) : students.length === 0 ? (

          <div className="empty-opportunities">

            <div className="feature-icon">
              🎓
            </div>

            <h3>
              No other students yet
            </h3>

            <p>
              You're currently the only
              registered student.
            </p>

          </div>

        ) : (

          <div className="opportunities-grid">

            {students.map((student) => (

              <div
                className="opportunity-card"
                key={student._id}
              >

                <div className="student-avatar">
                  {student.name
                    ?.charAt(0)
                    .toUpperCase()}
                </div>

                <h2>
                  {student.name}
                </h2>

                <h4>
                  {student.branch}
                </h4>

                <p className="opportunity-description">
                  🎓 {student.college}
                </p>

                <div className="opportunity-deadline">
                  <span>
                    Year
                  </span>

                  <strong>
                    {student.year}
                  </strong>
                </div>

                <button
                  className="primary-btn"
                  onClick={() =>
                    sendConnectionRequest(
                      student._id
                    )
                  }
                  style={{
                    width: "100%",
                    marginTop: "20px",
                  }}
                >
                  Connect →
                </button>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default FindStudents;