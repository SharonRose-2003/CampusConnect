import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard({
  user,
  onLogout,
  onEditProfile,
  onOpportunities,
  onCommunities,
  onMyApplications,
  onNotifications,
  onFindStudents,
   onConnectionRequests,
}) {
  const [students, setStudents] = useState([]);
  const [showStudents, setShowStudents] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [requests, setRequests] = useState([]);
  const [showRequests, setShowRequests] = useState(false);
  const [requestsLoading, setRequestsLoading] = useState(false);

  const [unreadNotifications, setUnreadNotifications] = useState(0);

  // ==========================================
  // USER ID
  // ==========================================

  const userId = user?.id || user?._id;

  // ==========================================
  // NOTIFICATIONS
  // ==========================================

  const fetchUnreadNotifications = async () => {
    try {
      if (!userId) return;

      const response = await axios.get(
        `http://localhost:5000/api/notifications/unread/${userId}`
      );

      setUnreadNotifications(response.data.count || 0);
    } catch (error) {
      console.error(
        "FETCH UNREAD NOTIFICATIONS ERROR:",
        error
      );
    }
  };

  useEffect(() => {
    fetchUnreadNotifications();

    const interval = setInterval(
      fetchUnreadNotifications,
      10000
    );

    return () => clearInterval(interval);
  }, [user]);

  // ==========================================
  // FETCH STUDENTS
  // ==========================================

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
      setShowStudents(true);
    } catch (error) {
      console.error(
        "FETCH STUDENTS ERROR:",
        error
      );

      setError("Unable to load students.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // SEND CONNECTION REQUEST
  // ==========================================

  const sendConnectionRequest = async (
    targetUserId
  ) => {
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
      console.error(
        "CONNECT ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to send connection request"
      );
    }
  };

  // ==========================================
  // FETCH CONNECTION REQUESTS
  // ==========================================

  const fetchRequests = async () => {
    try {
      setRequestsLoading(true);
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
      setShowRequests(true);
    } catch (error) {
      console.error(
        "FAILED TO FETCH REQUESTS:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load connection requests."
      );
    } finally {
      setRequestsLoading(false);
    }
  };

  // ==========================================
  // INITIAL
  // ==========================================

  const initial =
    user?.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="dashboard-page">

      {/* ==========================================
          NAVBAR
      ========================================== */}

      <nav className="navbar dashboard-navbar">

        <div className="logo">
          Campus<span>Connect</span>
        </div>

        <div className="dashboard-nav-actions">

          <button
            className="notification-bell"
            onClick={onNotifications}
            title="Notifications"
          >
            🔔

            {unreadNotifications > 0 && (
              <span className="notification-badge">
                {unreadNotifications > 99
                  ? "99+"
                  : unreadNotifications}
              </span>
            )}
          </button>

          <div className="nav-user">
            <div className="nav-user-avatar">
              {initial}
            </div>

            <span>{user?.name}</span>
          </div>

          <button
            className="login-btn"
            onClick={onLogout}
          >
            Log out
          </button>

        </div>
      </nav>


      {/* ==========================================
          MAIN
      ========================================== */}

      <main className="dashboard-container">

        {/* ==========================================
            HERO
        ========================================== */}

        <section className="dashboard-hero">

          <div className="dashboard-hero-content">

            <p className="section-label">
              MY PROFILE
            </p>

            <h1>
              Welcome back,{" "}
              <span>{user?.name}</span> 👋
            </h1>

            <p className="dashboard-subtitle">
              Your campus network is waiting for you.
              Discover people, opportunities and
              communities beyond your college.
            </p>

            <div className="dashboard-hero-actions">

              <button
                className="primary-btn"
                onClick={onOpportunities}
              >
                Explore Opportunities →
              </button>

              <button
  className="secondary-btn"
  onClick={onFindStudents}
>
  🤝 Find Students
</button>

            </div>

          </div>

          <div className="dashboard-hero-decoration">
            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>

            <div className="hero-floating-card">
              <span>🌐</span>
              <div>
                <strong>Campus Network</strong>
                <small>Connect beyond your campus</small>
              </div>
            </div>
          </div>

        </section>


        {/* ==========================================
            PROFILE CARD
        ========================================== */}

        <section className="profile-card">

          <div className="profile-avatar-large">
            {initial}
          </div>

          <div className="profile-info">

            <div className="profile-item">
              <span>Name</span>
              <strong>{user?.name || "—"}</strong>
            </div>

            <div className="profile-item">
              <span>Email</span>
              <strong>{user?.email || "—"}</strong>
            </div>

            <div className="profile-item">
              <span>College</span>
              <strong>{user?.college || "—"}</strong>
            </div>

            <div className="profile-item">
              <span>Branch</span>
              <strong>{user?.branch || "—"}</strong>
            </div>

            <div className="profile-item">
              <span>Year</span>
              <strong>
                {user?.year
                  ? `Year ${user.year}`
                  : "—"}
              </strong>
            </div>

          </div>

          <button
            className="edit-profile-btn"
            onClick={onEditProfile}
          >
            Edit Profile
          </button>

        </section>


        {/* ==========================================
            QUICK ACTIONS
        ========================================== */}

        <section className="quick-actions">

          <div className="quick-action-card">
            <div className="quick-icon blue">
              🔔
            </div>

            <div>
              <span>UPDATES</span>
              <h3>Notifications</h3>
              <p>
                Stay updated with your latest
                CampusConnect activity.
              </p>
            </div>

            <button
              className="outline-action"
              onClick={onNotifications}
            >
              View →
            </button>
          </div>


          <div className="quick-action-card">
            <div className="quick-icon purple">
              🤝
            </div>

            <div>
              <span>NETWORK</span>
              <h3>Connection Requests</h3>
              <p>
                See students who want to connect
                with you.
              </p>
            </div>

            <button
  className="outline-action"
  onClick={onConnectionRequests}
>
  View →
</button>

          </div>


          <div className="quick-action-card">
            <div className="quick-icon green">
              🚀
            </div>

            <div>
              <span>OPPORTUNITIES</span>
              <h3>My Applications</h3>
              <p>
                Track the opportunities you've
                applied for.
              </p>
            </div>

            <button
              className="outline-action"
              onClick={onMyApplications}
            >
              View →
            </button>
          </div>

        </section>


        {/* ==========================================
            EXPLORE SECTION
        ========================================== */}

        <div className="dashboard-section-heading">

          <div>
            <p className="section-label">
              EXPLORE
            </p>

            <h2>
              Everything starts here.
            </h2>

            <p>
              Discover people, opportunities and
              communities that help you grow.
            </p>
          </div>

        </div>


        <section className="dashboard-grid">

          {/* FIND STUDENTS */}

          <div className="dashboard-card premium-card">

            <div className="card-decoration"></div>

            <div className="feature-icon">
              🤝
            </div>

            <span className="card-label">
              NETWORK
            </span>

            <h3>
              Find Students
            </h3>

            <p>
              Connect with students from different
              colleges who share your interests,
              skills and goals.
            </p>

            <button
  className="card-action"
  onClick={onFindStudents}
>
  Discover students →
</button>

          </div>


          {/* OPPORTUNITIES */}

          <div className="dashboard-card premium-card featured-card">

            <div className="card-decoration"></div>

            <div className="feature-icon">
              🚀
            </div>

            <span className="card-label">
              CAREER
            </span>

            <h3>
              Opportunities
            </h3>

            <p>
              Explore internships, hackathons,
              workshops, events and competitions.
            </p>

            <button
              className="card-action"
              onClick={onOpportunities}
            >
              Explore opportunities →
            </button>

          </div>


          {/* COMMUNITIES */}

          <div className="dashboard-card premium-card">

            <div className="card-decoration"></div>

            <div className="feature-icon">
              💬
            </div>

            <span className="card-label">
              COMMUNITY
            </span>

            <h3>
              Communities
            </h3>

            <p>
              Join communities, share ideas and
              collaborate with students beyond
              your college.
            </p>

            <button
              className="card-action"
              onClick={onCommunities}
            >
              Explore communities →
            </button>

          </div>

        </section>


        {/* ==========================================
            ERROR
        ========================================== */}

        {error && (
          <div className="dashboard-error">
            ⚠️ {error}
          </div>
        )}


        {/* ==========================================
            CONNECTION REQUESTS
        ========================================== */}

        {showRequests && (

          <section className="dashboard-content-section">

            <div className="students-header">

              <div>
                <p className="section-label">
                  CONNECTIONS
                </p>

                <h2>
                  Connection Requests
                </h2>

                <p>
                  Students who want to connect
                  with you.
                </p>
              </div>

              <button
                className="secondary-btn"
                onClick={() =>
                  setShowRequests(false)
                }
              >
                Hide
              </button>

            </div>


            {requests.length === 0 ? (

              <div className="empty-students">

                <div className="empty-icon">
                  🤝
                </div>

                <h3>
                  No connection requests
                </h3>

                <p>
                  When someone sends you a
                  connection request, it will
                  appear here.
                </p>

              </div>

            ) : (

              <div className="students-grid">

                {requests.map((request) => (

                  <div
                    className="student-card"
                    key={request._id}
                  >

                    <div className="student-avatar">
                      {request.name
                        ?.charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="student-info">

                      <h3>
                        {request.name}
                      </h3>

                      <p>
                        {request.branch}
                      </p>

                      <p>
                        {request.college}
                      </p>

                      <span>
                        Year {request.year}
                      </span>

                    </div>

                    <div className="request-buttons">

                      <button className="primary-btn">
                        Accept
                      </button>

                      <button className="secondary-btn">
                        Reject
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>

        )}


        {/* ==========================================
            STUDENTS
        ========================================== */}

        {showStudents && (

          <section className="dashboard-content-section">

            <div className="students-header">

              <div>
                <p className="section-label">
                  CAMPUSCONNECT NETWORK
                </p>

                <h2>
                  Discover Students
                </h2>

                <p>
                  Connect with students from
                  different colleges.
                </p>
              </div>

              <button
                className="secondary-btn"
                onClick={() =>
                  setShowStudents(false)
                }
              >
                Hide
              </button>

            </div>


            {students.length === 0 ? (

              <div className="empty-students">

                <div className="empty-icon">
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

              <div className="students-grid">

                {students.map((student) => (

                  <div
                    className="student-card"
                    key={student._id}
                  >

                    <div className="student-avatar">
                      {student.name
                        ?.charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="student-info">

                      <h3>
                        {student.name}
                      </h3>

                      <p>
                        {student.branch}
                      </p>

                      <p>
                        {student.college}
                      </p>

                      <span>
                        Year {student.year}
                      </span>

                    </div>

                    <button
                      className="connect-student-btn"
                      onClick={() =>
                        sendConnectionRequest(
                          student._id
                        )
                      }
                    >
                      Connect →
                    </button>

                  </div>

                ))}

              </div>

            )}

          </section>

        )}

      </main>

    </div>
  );
}

export default Dashboard;