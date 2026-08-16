const express = require("express");

const {
  applyForOpportunity,
  getMyApplications,
  getOpportunityApplications,
  updateApplicationStatus,
  withdrawApplication,
} = require("../controllers/applicationController");

const router = express.Router();

// ==========================================
// APPLY FOR OPPORTUNITY
// POST /api/applications
// ==========================================

router.post("/", applyForOpportunity);


// ==========================================
// GET MY APPLICATIONS
// GET /api/applications/my/:applicantId
// ==========================================

router.get(
  "/my/:applicantId",
  getMyApplications
);


// ==========================================
// GET APPLICATIONS FOR OPPORTUNITY
// GET /api/applications/opportunity/:opportunityId
// ==========================================

router.get(
  "/opportunity/:opportunityId",
  getOpportunityApplications
);


// ==========================================
// UPDATE APPLICATION STATUS
// PUT /api/applications/:applicationId/status
// ==========================================

router.put(
  "/:applicationId/status",
  updateApplicationStatus
);


// ==========================================
// WITHDRAW APPLICATION
// DELETE /api/applications/:applicationId
// ==========================================

router.delete(
  "/:applicationId",
  withdrawApplication
);


module.exports = router;