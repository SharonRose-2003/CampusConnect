const User = require("../models/User");
const Notification = require("../models/Notification");

// ==========================================
// GET ALL USERS
// ==========================================

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// SEND CONNECTION REQUEST
// ==========================================

const sendConnectionRequest = async (req, res) => {
  try {
    const { userId, targetUserId } = req.body;

    // Check required IDs
    if (!userId || !targetUserId) {
      return res.status(400).json({
        message: "User IDs are required",
      });
    }

    // Cannot connect with yourself
    if (userId === targetUserId) {
      return res.status(400).json({
        message: "You cannot connect with yourself",
      });
    }

    // Find both users
    const user = await User.findById(userId);
    const targetUser = await User.findById(targetUserId);

    if (!user || !targetUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Already connected?
    if (
      user.connections.includes(targetUserId)
    ) {
      return res.status(400).json({
        message: "You are already connected",
      });
    }

    // Request already sent?
    if (
      targetUser.connectionRequests.includes(
        userId
      )
    ) {
      return res.status(400).json({
        message:
          "Connection request already sent",
      });
    }

    // Add request to target user's requests
    targetUser.connectionRequests.push(
      userId
    );

    await targetUser.save();

    // ==========================================
    // CREATE NOTIFICATION
    // ==========================================

    await Notification.create({
      recipient: targetUserId,
      sender: userId,
      type: "connection_request",
      message: `${user.name} sent you a connection request.`,
      relatedId: userId,
    });

    res.status(200).json({
      message:
        "Connection request sent successfully",
    });

  } catch (error) {
    console.error(
      "SEND CONNECTION REQUEST ERROR:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET CONNECTION REQUESTS
// ==========================================

const getConnectionRequests = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .populate(
        "connectionRequests",
        "name email college branch year profileImage"
      );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user.connectionRequests);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// ACCEPT CONNECTION REQUEST
// ==========================================

const acceptConnectionRequest = async (req, res) => {
  try {
    const { userId, requesterId } = req.body;

    if (!userId || !requesterId) {
      return res.status(400).json({
        message: "User IDs are required",
      });
    }

    const user = await User.findById(userId);
    const requester = await User.findById(requesterId);

    if (!user || !requester) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Check whether the request actually exists
    const requestExists = user.connectionRequests.some(
      (id) => id.toString() === requesterId
    );

    if (!requestExists) {
      return res.status(400).json({
        message: "Connection request not found",
      });
    }

    // Remove request from pending requests
    user.connectionRequests =
      user.connectionRequests.filter(
        (id) => id.toString() !== requesterId
      );

    // Add each user to the other's connections
    if (!user.connections.some(
      (id) => id.toString() === requesterId
    )) {
      user.connections.push(requesterId);
    }

    if (!requester.connections.some(
      (id) => id.toString() === userId
    )) {
      requester.connections.push(userId);
    }

    await user.save();
    await requester.save();

    res.status(200).json({
      message: "Connection request accepted",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// REJECT CONNECTION REQUEST
// ==========================================

const rejectConnectionRequest = async (req, res) => {
  try {
    const { userId, requesterId } = req.body;

    if (!userId || !requesterId) {
      return res.status(400).json({
        message: "User IDs are required",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const requestExists = user.connectionRequests.some(
      (id) => id.toString() === requesterId
    );

    if (!requestExists) {
      return res.status(400).json({
        message: "Connection request not found",
      });
    }

    // Remove the request
    user.connectionRequests =
      user.connectionRequests.filter(
        (id) => id.toString() !== requesterId
      );

    await user.save();

    res.status(200).json({
      message: "Connection request rejected",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


module.exports = {
  getAllUsers,
  sendConnectionRequest,
  getConnectionRequests,
  acceptConnectionRequest,
  rejectConnectionRequest,
};