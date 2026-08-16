import { useEffect, useState } from "react";
import axios from "axios";

function Notifications({ user, onBack }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = user?.id || user?._id;

  // ==========================================
  // FETCH NOTIFICATIONS
  // ==========================================

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      if (!userId) {
        setError("User information is missing.");
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/notifications/${userId}`
      );

      setNotifications(response.data);
    } catch (error) {
      console.error(
        "FETCH NOTIFICATIONS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [userId]);

  // ==========================================
  // MARK ONE AS READ
  // ==========================================

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/notifications/${notificationId}/read`
      );

      setNotifications((previous) =>
        previous.map((notification) =>
          notification._id === notificationId
            ? {
                ...notification,
                isRead: true,
              }
            : notification
        )
      );
    } catch (error) {
      console.error(
        "MARK AS READ ERROR:",
        error
      );
    }
  };

  // ==========================================
  // MARK ALL AS READ
  // ==========================================

  const markAllAsRead = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/notifications/read-all/${userId}`
      );

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );
    } catch (error) {
      console.error(
        "MARK ALL AS READ ERROR:",
        error
      );
    }
  };

  // ==========================================
  // DELETE NOTIFICATION
  // ==========================================

  const deleteNotification = async (
    notificationId
  ) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/notifications/${notificationId}`
      );

      setNotifications((previous) =>
        previous.filter(
          (notification) =>
            notification._id !== notificationId
        )
      );
    } catch (error) {
      console.error(
        "DELETE NOTIFICATION ERROR:",
        error
      );
    }
  };

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    return new Date(date).toLocaleString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }
    );
  };

  // ==========================================
  // NOTIFICATION ICON
  // ==========================================

  const getNotificationIcon = (type) => {
    switch (type) {
      case "connection_request":
        return "🤝";

      case "connection_accepted":
        return "🎉";

      case "opportunity_application":
        return "📝";

      case "application_accepted":
        return "✅";

      case "application_rejected":
        return "❌";

      case "community_join":
        return "💬";

      default:
        return "🔔";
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


      <main className="opportunities-container">

        {/* HEADER */}

        <div className="opportunities-header">

          <p className="section-label">
            CAMPUSCONNECT
          </p>

          <h1>
            Your <span>Notifications</span>
          </h1>

          <p>
            Stay updated with your connections,
            applications and communities.
          </p>

        </div>


        {/* ACTION BAR */}

        {notifications.length > 0 && (

          <div className="requests-bar">

            <div>

              <p className="section-label">
                NOTIFICATIONS
              </p>

              <h2>
                {notifications.filter(
                  (notification) =>
                    !notification.isRead
                ).length}{" "}
                unread
              </h2>

            </div>

            <button
              className="secondary-btn"
              onClick={markAllAsRead}
            >
              Mark all as read
            </button>

          </div>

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
              🔔
            </div>

            <h3>
              Loading notifications...
            </h3>

          </div>

        ) : notifications.length === 0 ? (

          /* EMPTY */

          <div className="empty-opportunities">

            <div className="feature-icon">
              🔔
            </div>

            <h3>
              No notifications yet
            </h3>

            <p>
              New connection requests,
              applications and updates
              will appear here.
            </p>

          </div>

        ) : (

          /* NOTIFICATION LIST */

          <div className="notifications-list">

            {notifications.map(
              (notification) => (

                <div
                  key={notification._id}
                  className={`notification-card ${
                    notification.isRead
                      ? "read"
                      : "unread"
                  }`}
                >

                  {/* ICON */}

                  <div className="notification-icon">
                    {getNotificationIcon(
                      notification.type
                    )}
                  </div>


                  {/* CONTENT */}

                  <div className="notification-content">

                    <p className="notification-message">
                      {notification.message}
                    </p>

                    {notification.sender && (
                      <p className="notification-sender">
                        From{" "}
                        <strong>
                          {
                            notification
                              .sender
                              .name
                          }
                        </strong>
                      </p>
                    )}

                    <span className="notification-time">
                      {formatDate(
                        notification.createdAt
                      )}
                    </span>

                  </div>


                  {/* ACTIONS */}

                  <div className="notification-actions">

                    {!notification.isRead && (

                      <button
                        className="secondary-btn"
                        onClick={() =>
                          markAsRead(
                            notification._id
                          )
                        }
                      >
                        Mark read
                      </button>

                    )}

                    <button
                      className="notification-delete"
                      onClick={() =>
                        deleteNotification(
                          notification._id
                        )
                      }
                      title="Delete notification"
                    >
                      ×
                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </main>

    </div>
  );
}

export default Notifications;