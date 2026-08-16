import { useEffect, useState } from "react";
import axios from "axios";

function Opportunities({ user, onBack, onAddOpportunity }) {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  // ==========================================
  // APPLICATION STATES
  // ==========================================

  const [appliedOpportunities, setAppliedOpportunities] =
    useState([]);

  const [applyingId, setApplyingId] =
    useState(null);

  const [applicationMessage, setApplicationMessage] =
    useState("");

  // ==========================================
  // APPLICANT STATES
  // ==========================================

  const [applicants, setApplicants] = useState([]);

  const [selectedOpportunity, setSelectedOpportunity] =
    useState(null);

  const [showApplicants, setShowApplicants] =
    useState(false);

  const [applicantsLoading, setApplicantsLoading] =
    useState(false);

  const [statusUpdating, setStatusUpdating] =
    useState(null);


  // ==========================================
  // GET ALL OPPORTUNITIES
  // ==========================================

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/opportunities"
      );

      setOpportunities(response.data);

    } catch (error) {
      console.error(
        "FETCH OPPORTUNITIES ERROR:",
        error
      );

      setError(
        "Unable to load opportunities."
      );

    } finally {
      setLoading(false);
    }
  };


  // ==========================================
  // GET USER'S APPLICATIONS
  // ==========================================

  const fetchMyApplications = async () => {
    try {
      const userId =
        user?.id || user?._id;

      if (!userId) {
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/applications/my/${userId}`
      );

      const appliedIds = response.data
        .map((application) => {
          return application.opportunity?._id;
        })
        .filter(Boolean);

      setAppliedOpportunities(
        appliedIds
      );

    } catch (error) {
      console.error(
        "FETCH MY APPLICATIONS ERROR:",
        error
      );
    }
  };


  // ==========================================
  // LOAD DATA
  // ==========================================

  useEffect(() => {
    fetchOpportunities();
  }, []);

  useEffect(() => {
    fetchMyApplications();
  }, [user]);


  // ==========================================
  // APPLY FOR OPPORTUNITY
  // ==========================================

  const handleApply = async (
    opportunityId
  ) => {
    try {
      const userId =
        user?.id || user?._id;

      if (!userId) {
        setApplicationMessage(
          "Please log in to apply for opportunities."
        );

        return;
      }

      // Prevent duplicate application
      if (
        appliedOpportunities.includes(
          opportunityId
        )
      ) {
        setApplicationMessage(
          "You have already applied for this opportunity."
        );

        return;
      }

      setApplyingId(
        opportunityId
      );

      setApplicationMessage("");

      const response =
        await axios.post(
          "http://localhost:5000/api/applications",
          {
            opportunityId:
              opportunityId,

            applicantId:
              userId,
          }
        );

      console.log(
        "APPLICATION RESPONSE:",
        response.data
      );

      // Add opportunity to applied list
      setAppliedOpportunities(
        (previous) => [
          ...previous,
          opportunityId,
        ]
      );

      setApplicationMessage(
        response.data.message ||
          "Application submitted successfully!"
      );

    } catch (error) {
      console.error(
        "APPLICATION ERROR:",
        error
      );

      console.log(
        "SERVER RESPONSE:",
        error.response?.data
      );

      setApplicationMessage(
        error.response?.data?.message ||
          "Failed to submit application."
      );

    } finally {
      setApplyingId(null);
    }
  };


  // ==========================================
  // GET APPLICANTS
  // ==========================================

  const fetchApplicants = async (
    opportunity
  ) => {
    try {
      setApplicantsLoading(true);
      setApplicationMessage("");

      const response =
        await axios.get(
          `http://localhost:5000/api/applications/opportunity/${opportunity._id}`
        );

      setApplicants(
        response.data
      );

      setSelectedOpportunity(
        opportunity
      );

      setShowApplicants(true);

    } catch (error) {
      console.error(
        "FETCH APPLICANTS ERROR:",
        error
      );

      setApplicationMessage(
        error.response?.data?.message ||
          "Unable to load applicants."
      );

    } finally {
      setApplicantsLoading(false);
    }
  };


  // ==========================================
  // ACCEPT / REJECT APPLICATION
  // ==========================================

  const updateApplicationStatus =
    async (
      applicationId,
      status
    ) => {
      try {
        setStatusUpdating(
          applicationId
        );

        const response =
          await axios.put(
            `http://localhost:5000/api/applications/${applicationId}/status`,
            {
              status:
                status,
            }
          );

        console.log(
          "STATUS UPDATE:",
          response.data
        );

        // Update current applicants list
        setApplicants(
          (previous) =>
            previous.map(
              (application) =>
                application._id ===
                applicationId
                  ? {
                      ...application,
                      status:
                        status,
                    }
                  : application
            )
        );

      } catch (error) {
        console.error(
          "UPDATE STATUS ERROR:",
          error
        );

        setApplicationMessage(
          error.response?.data?.message ||
            "Unable to update application status."
        );

      } finally {
        setStatusUpdating(
          null
        );
      }
    };


  // ==========================================
  // SEARCH + FILTER
  // ==========================================

  const filteredOpportunities =
    opportunities.filter(
      (opportunity) => {
        const searchText =
          search
            .toLowerCase()
            .trim();

        const matchesSearch =
          !searchText ||
          opportunity.title
            ?.toLowerCase()
            .includes(
              searchText
            ) ||
          opportunity.organization
            ?.toLowerCase()
            .includes(
              searchText
            ) ||
          opportunity.description
            ?.toLowerCase()
            .includes(
              searchText
            ) ||
          opportunity.skills?.some(
            (skill) =>
              skill
                .toLowerCase()
                .includes(
                  searchText
                )
          );

        const matchesType =
          typeFilter === "All" ||
          opportunity.type ===
            typeFilter;

        return (
          matchesSearch &&
          matchesType
        );
      }
    );


  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (
    date
  ) => {
    return new Date(
      date
    ).toLocaleDateString(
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
          Campus
          <span>
            Connect
          </span>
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
            Discover{" "}
            <span>
              Opportunities
            </span>
          </h1>

          <p>
            Find internships,
            hackathons,
            workshops,
            events and
            competitions.
          </p>

          <button
            className="primary-btn"
            onClick={() =>
              onAddOpportunity()
            }
          >
            + Share Opportunity
          </button>

        </div>


        {/* SEARCH + FILTER */}

        <div className="opportunity-filters">

          <input
            type="text"
            placeholder="🔍 Search opportunities..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <select
            value={
              typeFilter
            }
            onChange={(e) =>
              setTypeFilter(
                e.target.value
              )
            }
          >

            <option value="All">
              All Types
            </option>

            <option value="Internship">
              Internships
            </option>

            <option value="Hackathon">
              Hackathons
            </option>

            <option value="Workshop">
              Workshops
            </option>

            <option value="Event">
              Events
            </option>

            <option value="Other">
              Other
            </option>

          </select>

        </div>


        {/* APPLICATION MESSAGE */}

        {applicationMessage && (
          <p className="register-message">
            {applicationMessage}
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

            <h3>
              Loading opportunities...
            </h3>

          </div>

        ) : filteredOpportunities.length ===
          0 ? (

          <div className="empty-opportunities">

            <div className="feature-icon">
              🚀
            </div>

            <h3>
              No opportunities found
            </h3>

            <p>
              Try changing your
              search or filter.
            </p>

          </div>

        ) : (

          /* OPPORTUNITY GRID */

          <div className="opportunities-grid">

            {filteredOpportunities.map(
              (opportunity) => {

                const isApplied =
                  appliedOpportunities.includes(
                    opportunity._id
                  );

                const isApplying =
                  applyingId ===
                  opportunity._id;

                const userId =
                  user?.id ||
                  user?._id;

                // Because your Opportunity
                // model uses createdBy
                const creatorId =
                  opportunity.createdBy?._id ||
                  opportunity.createdBy;

                const isOwner =
                  creatorId &&
                  userId &&
                  creatorId.toString() ===
                    userId.toString();

                return (
                  <div
                    className="opportunity-card"
                    key={
                      opportunity._id
                    }
                  >

                    {/* TOP */}

                    <div className="opportunity-top">

                      <span className="opportunity-type">
                        {
                          opportunity.type
                        }
                      </span>

                      <span className="opportunity-location">
                        📍{" "}
                        {
                          opportunity.location ||
                          "Online"
                        }
                      </span>

                    </div>


                    {/* TITLE */}

                    <h2>
                      {
                        opportunity.title
                      }
                    </h2>


                    {/* ORGANIZATION */}

                    <h4>
                      {
                        opportunity.organization
                      }
                    </h4>


                    {/* DESCRIPTION */}

                    <p className="opportunity-description">
                      {
                        opportunity.description
                      }
                    </p>


                    {/* SKILLS */}

                    {opportunity.skills &&
                      opportunity.skills
                        .length >
                        0 && (

                        <div className="opportunity-skills">

                          {opportunity.skills.map(
                            (skill) => (
                              <span
                                key={skill}
                                className="skill-tag"
                              >
                                {
                                  skill
                                }
                              </span>
                            )
                          )}

                        </div>

                      )}


                    {/* DEADLINE */}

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


                    {/* POSTED BY */}

                    {opportunity.createdBy && (

                      <p className="opportunity-posted">

                        Posted by{" "}

                        <strong>
                          {
                            opportunity
                              .createdBy
                              ?.name ||
                            "Student"
                          }
                        </strong>

                      </p>

                    )}


                    {/* ACTIONS */}

                    <div
                      className="opportunity-actions"
                      style={{
                        display:
                          "flex",
                        gap: "10px",
                        marginTop:
                          "15px",
                        flexWrap:
                          "wrap",
                      }}
                    >

                      {/* OWNER: VIEW APPLICANTS */}

                      {isOwner && (
                        <button
                          type="button"
                          className="secondary-btn"
                          onClick={() =>
                            fetchApplicants(
                              opportunity
                            )
                          }
                        >
                          👥 View Applicants
                        </button>
                      )}


                      {/* APPLY */}

                      {!isOwner && (
                        <button
                          type="button"
                          className="primary-btn opportunity-apply"
                          disabled={
                            isApplied ||
                            isApplying
                          }
                          onClick={() =>
                            handleApply(
                              opportunity._id
                            )
                          }
                        >
                          {isApplying
                            ? "Applying..."
                            : isApplied
                            ? "Applied ✓"
                            : "Apply Now →"}
                        </button>
                      )}


                      {/* EXTERNAL LINK */}

                      {opportunity.link && (

                        <a
                          href={
                            opportunity.link
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="secondary-btn"
                        >
                          Open Link ↗
                        </a>

                      )}

                    </div>

                  </div>
                );
              }
            )}

          </div>

        )}


        {/* ==========================================
            APPLICANTS SECTION
        ========================================== */}

        {showApplicants && (

          <section className="students-section">

            <div className="students-header">

              <div>

                <p className="section-label">
                  APPLICANTS
                </p>

                <h2>
                  {
                    selectedOpportunity?.title
                  }
                </h2>

                <p>
                  Students who applied
                  for this opportunity.
                </p>

              </div>

              <button
                className="secondary-btn"
                onClick={() => {
                  setShowApplicants(
                    false
                  );

                  setApplicants([]);

                  setSelectedOpportunity(
                    null
                  );
                }}
              >
                Hide
              </button>

            </div>


            {applicantsLoading ? (

              <div className="empty-students">

                <h3>
                  Loading applicants...
                </h3>

              </div>

            ) : applicants.length ===
              0 ? (

              <div className="empty-students">

                <div className="feature-icon">
                  👥
                </div>

                <h3>
                  No applicants yet
                </h3>

                <p>
                  Students who apply
                  will appear here.
                </p>

              </div>

            ) : (

              <div className="students-grid">

                {applicants.map(
                  (application) => (

                    <div
                      className="student-card"
                      key={
                        application._id
                      }
                    >

                      <div className="student-avatar">

                        {application
                          .applicant
                          ?.name
                          ?.charAt(0)
                          .toUpperCase()}

                      </div>


                      <div className="student-info">

                        <h3>
                          {
                            application
                              .applicant
                              ?.name
                          }
                        </h3>

                        <p>
                          {
                            application
                              .applicant
                              ?.branch
                          }
                        </p>

                        <p>
                          {
                            application
                              .applicant
                              ?.college
                          }
                        </p>

                        <p>
                          {
                            application
                              .applicant
                              ?.email
                          }
                        </p>

                        <span>
                          Year{" "}
                          {
                            application
                              .applicant
                              ?.year
                          }
                        </span>

                      </div>


                      <div className="request-buttons">

                        <span
                          className={
                            application.status ===
                            "Accepted"
                              ? "application-status accepted"
                              : application.status ===
                                "Rejected"
                              ? "application-status rejected"
                              : "application-status pending"
                          }
                        >
                          {
                            application.status
                          }
                        </span>


                        {application.status ===
                          "Pending" && (

                          <>

                            <button
                              className="primary-btn"
                              disabled={
                                statusUpdating ===
                                application._id
                              }
                              onClick={() =>
                                updateApplicationStatus(
                                  application._id,
                                  "Accepted"
                                )
                              }
                            >
                              {statusUpdating ===
                              application._id
                                ? "Updating..."
                                : "Accept"}
                            </button>


                            <button
                              className="secondary-btn"
                              disabled={
                                statusUpdating ===
                                application._id
                              }
                              onClick={() =>
                                updateApplicationStatus(
                                  application._id,
                                  "Rejected"
                                )
                              }
                            >
                              Reject
                            </button>

                          </>

                        )}

                      </div>

                    </div>

                  )
                )}

              </div>

            )}

          </section>

        )}

      </main>

    </div>
  );
}

export default Opportunities;