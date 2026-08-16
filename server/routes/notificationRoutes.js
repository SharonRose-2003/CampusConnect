const express = require("express");

const {
  getMyNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

const router = express.Router();


// GET UNREAD COUNT
router.get(
  "/unread/:userId",
  getUnreadCount
);


// MARK ALL AS READ
router.put(
  "/read-all/:userId",
  markAllAsRead
);


// GET ALL NOTIFICATIONS
router.get(
  "/:userId",
  getMyNotifications
);


// MARK ONE AS READ
router.put(
  "/:notificationId/read",
  markAsRead
);


// DELETE NOTIFICATION
router.delete(
  "/:notificationId",
  deleteNotification
);


module.exports = router;