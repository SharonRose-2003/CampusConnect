const express = require("express");

const {
  getAllUsers,
  sendConnectionRequest,
  getConnectionRequests,
  acceptConnectionRequest,
  rejectConnectionRequest,
} = require("../controllers/userController");

const router = express.Router();

// Get all students
router.get("/", getAllUsers);

// Send connection request
router.post("/connect", sendConnectionRequest);

// Get connection requests
router.get(
  "/requests/:userId",
  getConnectionRequests
);

// Accept connection request
router.post(
  "/requests/accept",
  acceptConnectionRequest
);

// Reject connection request
router.post(
  "/requests/reject",
  rejectConnectionRequest
);

module.exports = router;