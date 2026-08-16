import { useEffect, useState } from "react";
import axios from "axios";

function Communities({ user, onBack }) {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const [showCreate, setShowCreate] =
    useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
  });

  const [creating, setCreating] = useState(false);

  // ==========================================
  // FETCH COMMUNITIES
  // ==========================================

  const fetchCommunities = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/communities"
      );

      setCommunities(response.data);
    } catch (error) {
      console.error(
        "FETCH COMMUNITIES ERROR:",
        error
      );

      setError(
        "Unable to load communities."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  // ==========================================
  // FORM CHANGE
  // ==========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // CREATE COMMUNITY
  // ==========================================

  const handleCreateCommunity = async (e) => {
    e.preventDefault();

    try {
      const userId =
        user?.id || user?._id;

      if (!userId) {
        setMessage(
          "Please log in again."
        );
        return;
      }

      setCreating(true);
      setMessage("");

      const response =
        await axios.post(
          "http://localhost:5000/api/communities",
          {
            name: formData.name,
            description:
              formData.description,
            category:
              formData.category,
            createdBy: userId,
          }
        );

      setMessage(
        response.data.message ||
          "Community created successfully!"
      );

      setFormData({
        name: "",
        description: "",
        category: "",
      });

      setShowCreate(false);

      fetchCommunities();

    } catch (error) {
      console.error(
        "CREATE COMMUNITY ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
          "Failed to create community."
      );
    } finally {
      setCreating(false);
    }
  };

  // ==========================================
  // JOIN COMMUNITY
  // ==========================================

  const joinCommunity = async (
    communityId
  ) => {
    try {
      const userId =
        user?.id || user?._id;

      if (!userId) {
        setMessage(
          "Please log in again."
        );
        return;
      }

      const response =
        await axios.post(
          "http://localhost:5000/api/communities/join",
          {
            communityId,
            userId,
          }
        );

      setMessage(
        response.data.message
      );

      fetchCommunities();

    } catch (error) {
      console.error(
        "JOIN COMMUNITY ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
          "Failed to join community."
      );
    }
  };

  // ==========================================
  // LEAVE COMMUNITY
  // ==========================================

  const leaveCommunity = async (
    communityId
  ) => {
    try {
      const userId =
        user?.id || user?._id;

      const response =
        await axios.post(
          "http://localhost:5000/api/communities/leave",
          {
            communityId,
            userId,
          }
        );

      setMessage(
        response.data.message
      );

      fetchCommunities();

    } catch (error) {
      console.error(
        "LEAVE COMMUNITY ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
          "Failed to leave community."
      );
    }
  };

  // ==========================================
  // CHECK MEMBERSHIP
  // ==========================================

  const isMember = (community) => {
    const userId =
      user?.id || user?._id;

    return community.members?.some(
      (member) =>
        member._id === userId ||
        member._id?.toString() ===
          userId?.toString()
    );
  };

  // ==========================================
  // FILTER
  // ==========================================

  const categories = [
    "All",
    ...new Set(
      communities.map(
        (community) =>
          community.category
      )
    ),
  ];

  const filteredCommunities =
    communities.filter(
      (community) => {
        const searchText =
          search
            .toLowerCase()
            .trim();

        const matchesSearch =
          !searchText ||
          community.name
            ?.toLowerCase()
            .includes(searchText) ||
          community.description
            ?.toLowerCase()
            .includes(searchText);

        const matchesCategory =
          categoryFilter === "All" ||
          community.category ===
            categoryFilter;

        return (
          matchesSearch &&
          matchesCategory
        );
      }
    );

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="opportunities-page">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          Campus
          <span>Connect</span>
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
            Explore{" "}
            <span>Communities</span>
          </h1>

          <p>
            Find students who share
            your interests and goals.
          </p>

          <button
            className="primary-btn"
            onClick={() =>
              setShowCreate(
                !showCreate
              )
            }
          >
            + Create Community
          </button>

        </div>


        {/* MESSAGE */}

        {message && (
          <p className="register-message">
            {message}
          </p>
        )}


        {/* CREATE FORM */}

        {showCreate && (

          <form
            className="add-opportunity-form"
            onSubmit={
              handleCreateCommunity
            }
          >

            <div className="form-group">

              <label>
                Community Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Web Development Club"
                value={
                  formData.name
                }
                onChange={
                  handleChange
                }
                required
              />

            </div>


            <div className="form-group">

              <label>
                Category
              </label>

              <input
                type="text"
                name="category"
                placeholder="Technology"
                value={
                  formData.category
                }
                onChange={
                  handleChange
                }
                required
              />

            </div>


            <div className="form-group full-width">

              <label>
                Description
              </label>

              <textarea
                name="description"
                placeholder="What is this community about?"
                value={
                  formData.description
                }
                onChange={
                  handleChange
                }
                rows="5"
                required
              />

            </div>


            <button
              type="submit"
              className="primary-btn"
              disabled={creating}
            >
              {creating
                ? "Creating..."
                : "Create Community"}
            </button>

          </form>
        )}


        {/* SEARCH + FILTER */}

        <div className="opportunity-filters">

          <input
            type="text"
            placeholder="🔍 Search communities..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <select
            value={
              categoryFilter
            }
            onChange={(e) =>
              setCategoryFilter(
                e.target.value
              )
            }
          >

            {categories.map(
              (category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              )
            )}

          </select>

        </div>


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
              Loading communities...
            </h3>

          </div>

        ) : filteredCommunities.length ===
          0 ? (

          <div className="empty-opportunities">

            <div className="feature-icon">
              💬
            </div>

            <h3>
              No communities found
            </h3>

            <p>
              Create the first
              community!
            </p>

          </div>

        ) : (

          <div className="opportunities-grid">

            {filteredCommunities.map(
              (community) => {

                const member =
                  isMember(
                    community
                  );

                const creatorId =
                  community.createdBy
                    ?._id;

                const userId =
                  user?.id ||
                  user?._id;

                const isCreator =
                  creatorId &&
                  userId &&
                  creatorId.toString() ===
                    userId.toString();

                return (

                  <div
                    className="opportunity-card"
                    key={
                      community._id
                    }
                  >

                    <div className="opportunity-top">

                      <span className="opportunity-type">
                        {
                          community.category
                        }
                      </span>

                      <span className="opportunity-location">
                        👥{" "}
                        {
                          community.members
                            ?.length ||
                          0
                        } members
                      </span>

                    </div>


                    <h2>
                      {
                        community.name
                      }
                    </h2>


                    <p className="opportunity-description">
                      {
                        community.description
                      }
                    </p>


                    {community.createdBy && (

                      <p className="opportunity-posted">

                        Created by{" "}

                        <strong>
                          {
                            community
                              .createdBy
                              .name
                          }
                        </strong>

                      </p>

                    )}


                    <div
                      className="opportunity-actions"
                      style={{
                        display:
                          "flex",
                        gap: "10px",
                        marginTop:
                          "15px",
                      }}
                    >

                      {isCreator ? (

                        <span>
                          👑 Creator
                        </span>

                      ) : member ? (

                        <button
                          className="secondary-btn"
                          onClick={() =>
                            leaveCommunity(
                              community._id
                            )
                          }
                        >
                          Leave Community
                        </button>

                      ) : (

                        <button
                          className="primary-btn"
                          onClick={() =>
                            joinCommunity(
                              community._id
                            )
                          }
                        >
                          Join Community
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

export default Communities;