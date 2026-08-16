const express = require("express");

const {
  getAllOpportunities,
  getOpportunity,
  createOpportunity,
  deleteOpportunity,
} = require("../controllers/opportunityController");

const router = express.Router();

// Get all opportunities
router.get("/", getAllOpportunities);

// Get one opportunity
router.get("/:id", getOpportunity);

// Create opportunity
router.post("/", createOpportunity);

// Delete opportunity
router.delete("/:id", deleteOpportunity);

module.exports = router;