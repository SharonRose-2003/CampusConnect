const express = require("express");

const {
  getAllCommunities,
  getCommunity,
  createCommunity,
  joinCommunity,
  leaveCommunity,
  getCommunityMembers,
} = require("../controllers/communityController");

const router = express.Router();

// GET all communities
router.get("/", getAllCommunities);

// GET community members
router.get("/:id/members", getCommunityMembers);

// GET single community
router.get("/:id", getCommunity);

// CREATE community
router.post("/", createCommunity);

// JOIN community
router.post("/join", joinCommunity);

// LEAVE community
router.post("/leave", leaveCommunity);

module.exports = router;