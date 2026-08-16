import { useState } from "react";
import "./App.css";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EditProfile from "./pages/EditProfile";
import Opportunities from "./pages/Opportunities";
import AddOpportunity from "./pages/AddOpportunity";
import Communities from "./pages/Communities";
import MyApplications from "./pages/MyApplications";
import Notifications from "./pages/Notifications";
import FindStudents from "./pages/FindStudents";
import ConnectionRequests from "./pages/ConnectionRequests";

function App() {
  // ==========================================
  // USER
  // ==========================================

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });


  // ==========================================
  // PAGE
  // ==========================================

  const [page, setPage] = useState(() => {
    return localStorage.getItem("token")
      ? "dashboard"
      : "home";
  });


  // ==========================================
  // LOGIN
  // ==========================================

  if (page === "login") {
    return (
      <Login
        onLogin={(loggedInUser) => {
          setUser(loggedInUser);
          setPage("dashboard");
        }}

        onRegister={() => {
          setPage("register");
        }}
      />
    );
  }


  // ==========================================
  // REGISTER
  // ==========================================

  if (page === "register") {
    return (
      <Register
        onLogin={() => {
          setPage("login");
        }}
      />
    );
  }


  // ==========================================
  // EDIT PROFILE
  // ==========================================

  if (page === "edit-profile") {
    return (
      <EditProfile
        user={user}

        onProfileUpdated={(updatedUser) => {
          setUser(updatedUser);

          localStorage.setItem(
            "user",
            JSON.stringify(updatedUser)
          );

          setPage("dashboard");
        }}

        onBack={() => {
          setPage("dashboard");
        }}
      />
    );
  }


  // ==========================================
  // ADD OPPORTUNITY
  // ==========================================

  if (page === "add-opportunity") {
    return (
      <AddOpportunity
        user={user}

        onBack={() => {
          setPage("opportunities");
        }}

        onCreated={() => {
          setPage("opportunities");
        }}
      />
    );
  }


  // ==========================================
  // OPPORTUNITIES
  // ==========================================

  if (page === "opportunities") {
    return (
      <Opportunities
        user={user}

        onBack={() => {
          setPage("dashboard");
        }}

        onAddOpportunity={() => {
          setPage("add-opportunity");
        }}
      />
    );
  }


  // ==========================================
  // COMMUNITIES
  // ==========================================

  if (page === "communities") {
    return (
      <Communities
        user={user}

        onBack={() => {
          setPage("dashboard");
        }}
      />
    );
  }


  // ==========================================
  // MY APPLICATIONS
  // ==========================================

  if (page === "my-applications") {
    return (
      <MyApplications
        user={user}

        onBack={() => {
          setPage("dashboard");
        }}
      />
    );
  }


  // ==========================================
  // NOTIFICATIONS
  // ==========================================

  if (page === "notifications") {
    return (
      <Notifications
        user={user}

        onBack={() => {
          setPage("dashboard");
        }}
      />
    );
  }

  if (page === "find-students") {
  return (
    <FindStudents
      user={user}
      onBack={() => {
        setPage("dashboard");
      }}
    />
  );
}

if (page === "connection-requests") {
  return (
    <ConnectionRequests
      user={user}
      onBack={() => {
        setPage("dashboard");
      }}
    />
  );
}

  // ==========================================
  // DASHBOARD
  // ==========================================

  if (page === "dashboard") {
    return (
      <Dashboard
        user={user}

        onEditProfile={() => {
          setPage("edit-profile");
        }}

        onOpportunities={() => {
          setPage("opportunities");
        }}

        onCommunities={() => {
          setPage("communities");
        }}

        onMyApplications={() => {
          setPage("my-applications");
        }}

        onNotifications={() => {
          setPage("notifications");
        }}

        onFindStudents={() => {
  setPage("find-students");
}}

onConnectionRequests={() => {
  setPage("connection-requests");
}}

        onLogout={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          setUser(null);
          setPage("home");
        }}
      />
    );
  }


  // ==========================================
  // HOME
  // ==========================================

  return (
    <div className="app">

      {/* ==========================================
          NAVBAR
      ========================================== */}

      <nav className="navbar">

        <div className="logo">
          Campus<span>Connect</span>
        </div>


        <div className="nav-links">

          <a href="#features">
            Features
          </a>

          <a href="#opportunities">
            Opportunities
          </a>

          <a href="#about">
            About
          </a>

        </div>


        <div className="nav-buttons">

          {user ? (

            <>

              <span className="welcome-user">
                Hi, {user.name}
              </span>

              <button
                className="login-btn"
                onClick={() => {
                  localStorage.removeItem(
                    "token"
                  );

                  localStorage.removeItem(
                    "user"
                  );

                  setUser(null);
                  setPage("home");
                }}
              >
                Log out
              </button>

            </>

          ) : (

            <>

              <button
                className="login-btn"
                onClick={() => {
                  setPage("login");
                }}
              >
                Log in
              </button>


              <button
                className="signup-btn"
                onClick={() => {
                  setPage("register");
                }}
              >
                Get Started
              </button>

            </>

          )}

        </div>

      </nav>


      {/* ==========================================
          HERO
      ========================================== */}

      <main>

        <section className="hero">

          <div className="hero-content">

            <div className="badge">
              🌐 Connect beyond your campus
            </div>


            <h1>
              Your campus network,
              <span>
                {" "}
                without boundaries.
              </span>
            </h1>


            <p>
              Connect with students from
              colleges across the country,
              discover opportunities, join
              communities, and build your
              professional network.
            </p>


            <div className="hero-buttons">

              <button
                className="primary-btn"
                onClick={() => {
                  setPage("register");
                }}
              >
                Join CampusConnect →
              </button>


              <button
                className="secondary-btn"
                onClick={() => {
                  if (user) {
                    setPage("opportunities");
                  } else {
                    setPage("login");
                  }
                }}
              >
                Explore opportunities
              </button>

            </div>


            {/* ==========================================
                STATS
            ========================================== */}

            <div className="stats">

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
                  10K+
                </strong>

                <span>
                  Students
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

          </div>


          {/* ==========================================
              NETWORK CARD
          ========================================== */}

          <div className="hero-card">

            <div className="network-card">

              <div className="card-header">

                <span>
                  Student Network
                </span>

                <span className="online">
                  ● Live
                </span>

              </div>


              <div className="student">

                <div className="avatar">
                  A
                </div>

                <div>
                  <strong>
                    Aditya Sharma
                  </strong>

                  <p>
                    Computer Science • RVCE
                  </p>
                </div>

              </div>


              <div className="student">

                <div className="avatar">
                  P
                </div>

                <div>
                  <strong>
                    Priya Nair
                  </strong>

                  <p>
                    Information Science • PESU
                  </p>
                </div>

              </div>


              <div className="student">

                <div className="avatar">
                  R
                </div>

                <div>
                  <strong>
                    Rahul Verma
                  </strong>

                  <p>
                    AI & ML • BMSCE
                  </p>
                </div>

              </div>


              <button className="connect-btn">
                Discover students
              </button>

            </div>

          </div>

        </section>


        {/* ==========================================
            FEATURES
        ========================================== */}

        <section
          className="features"
          id="features"
        >

          <div className="section-heading">

            <p className="section-label">
              WHY CAMPUSCONNECT
            </p>


            <h2>
              Everything you need to
              <span>
                {" "}
                grow together.
              </span>
            </h2>


            <p>
              One platform to discover
              people, opportunities and
              communities beyond your own
              college.
            </p>

          </div>


          <div className="feature-grid">

            <div className="feature-card">

              <div className="feature-icon">
                🤝
              </div>

              <h3>
                Connect with Students
              </h3>

              <p>
                Find students with similar
                interests, skills and career
                goals across different
                colleges.
              </p>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                🚀
              </div>

              <h3>
                Discover Opportunities
              </h3>

              <p>
                Find internships,
                hackathons, workshops,
                events and other
                opportunities shared by
                the community.
              </p>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                💬
              </div>

              <h3>
                Build Communities
              </h3>

              <p>
                Join college communities,
                discuss ideas and
                collaborate on projects
                with other students.
              </p>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;