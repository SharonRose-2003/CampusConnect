const Community = require("../models/Community");
const User = require("../models/User");

// ==========================================
// GET ALL COMMUNITIES
// ==========================================

const getAllCommunities = async (req, res) => {
  try {
    const communities = await Community.find()
      .populate("createdBy", "name college")
      .populate("members", "name college branch year")
      .sort({ createdAt: -1 });

    res.status(200).json(communities);
  } catch (error) {
    console.error("GET COMMUNITIES ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET SINGLE COMMUNITY
// ==========================================

const getCommunity = async (req, res) => {
  try {
    const { id } = req.params;

    const community = await Community.findById(id)
      .populate("createdBy", "name college")
      .populate("members", "name college branch year");

    if (!community) {
      return res.status(404).json({
        message: "Community not found",
      });
    }

    res.status(200).json(community);
  } catch (error) {
    console.error("GET COMMUNITY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// CREATE COMMUNITY
// ==========================================

const createCommunity = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      createdBy,
    } = req.body;

    // Check required fields
    if (!name) {
      return res.status(400).json({
        message: "Community name is required",
      });
    }

    if (!description) {
      return res.status(400).json({
        message: "Description is required",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required",
      });
    }

    if (!createdBy) {
      return res.status(400).json({
        message: "Creator information is missing",
      });
    }

    // Check whether creator exists
    const user = await User.findById(createdBy);

    if (!user) {
      return res.status(404).json({
        message: "Creator not found",
      });
    }

    // Create community
    const community = await Community.create({
      name,
      description,
      category,
      createdBy,
      members: [createdBy],
    });

    // Populate creator
    const populatedCommunity =
      await Community.findById(community._id)
        .populate("createdBy", "name college")
        .populate("members", "name college branch year");

    res.status(201).json({
      message: "Community created successfully",
      community: populatedCommunity,
    });
  } catch (error) {
    console.error("CREATE COMMUNITY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// JOIN COMMUNITY
// ==========================================

const joinCommunity = async (req, res) => {
  try {
    const { communityId, userId } = req.body;

    if (!communityId || !userId) {
      return res.status(400).json({
        message: "Community ID and user ID are required",
      });
    }

    const community = await Community.findById(
      communityId
    );

    if (!community) {
      return res.status(404).json({
        message: "Community not found",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Already a member?
    if (
      community.members.some(
        (memberId) =>
          memberId.toString() === userId.toString()
      )
    ) {
      return res.status(400).json({
        message: "You are already a member",
      });
    }

    community.members.push(userId);

    await community.save();

    res.status(200).json({
      message: "Joined community successfully",
    });
  } catch (error) {
    console.error("JOIN COMMUNITY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// LEAVE COMMUNITY
// ==========================================

const leaveCommunity = async (req, res) => {
  try {
    const { communityId, userId } = req.body;

    if (!communityId || !userId) {
      return res.status(400).json({
        message: "Community ID and user ID are required",
      });
    }

    const community = await Community.findById(
      communityId
    );

    if (!community) {
      return res.status(404).json({
        message: "Community not found",
      });
    }

    // Creator cannot leave their own community
    if (
      community.createdBy.toString() ===
      userId.toString()
    ) {
      return res.status(400).json({
        message:
          "Community creator cannot leave the community",
      });
    }

    community.members =
      community.members.filter(
        (memberId) =>
          memberId.toString() !==
          userId.toString()
      );

    await community.save();

    res.status(200).json({
      message: "Left community successfully",
    });
  } catch (error) {
    console.error("LEAVE COMMUNITY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET COMMUNITY MEMBERS
// ==========================================

const getCommunityMembers = async (req, res) => {
  try {
    const { id } = req.params;

    const community = await Community.findById(id)
      .populate(
        "members",
        "name email college branch year profileImage"
      );

    if (!community) {
      return res.status(404).json({
        message: "Community not found",
      });
    }

    res.status(200).json(
      community.members
    );
  } catch (error) {
    console.error(
      "GET COMMUNITY MEMBERS ERROR:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


module.exports = {
  getAllCommunities,
  getCommunity,
  createCommunity,
  joinCommunity,
  leaveCommunity,
  getCommunityMembers,
};