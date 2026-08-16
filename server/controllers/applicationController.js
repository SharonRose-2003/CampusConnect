const Application = require("../models/Application");
const Opportunity = require("../models/Opportunity");
const Notification = require("../models/Notification");
const User = require("../models/User");

// ==========================================
// APPLY FOR AN OPPORTUNITY
// ==========================================

const applyForOpportunity = async (req, res) => {
  try {
    const { opportunityId, applicantId } = req.body;

    // Check required fields
    if (!opportunityId) {
      return res.status(400).json({
        message: "Opportunity ID is required",
      });
    }

    if (!applicantId) {
      return res.status(400).json({
        message: "Applicant ID is required",
      });
    }

    // Check whether opportunity exists
    const opportunity = await Opportunity.findById(opportunityId);

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found",
      });
    }

    // Check whether user already applied
    const existingApplication = await Application.findOne({
      opportunity: opportunityId,
      applicant: applicantId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this opportunity",
      });
    }

    // Create application
    const application = await Application.create({
      opportunity: opportunityId,
      applicant: applicantId,
      status: "Pending",
    });

    // ==========================================
// CREATE NOTIFICATION FOR OPPORTUNITY OWNER
// ==========================================

const applicant = await User.findById(
  applicantId
);

if (applicant) {
  await Notification.create({
    recipient: opportunity.createdBy,
    sender: applicantId,
    type: "opportunity_application",
    message: `${applicant.name} applied for your opportunity "${opportunity.title}".`,
    relatedId: application._id,
  });
}

    // Populate opportunity and applicant information
    const populatedApplication =
      await Application.findById(application._id)
        .populate(
          "opportunity",
          "title organization type deadline"
        )
        .populate(
          "applicant",
          "name email college branch year"
        );

    res.status(201).json({
      message: "Application submitted successfully",
      application: populatedApplication,
    });

  } catch (error) {
    console.error("APPLY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET MY APPLICATIONS
// ==========================================

const getMyApplications = async (req, res) => {
  try {
    const { applicantId } = req.params;

    if (!applicantId) {
      return res.status(400).json({
        message: "Applicant ID is required",
      });
    }

    const applications = await Application.find({
      applicant: applicantId,
    })
      .populate(
        "opportunity",
        "title organization type deadline link"
      )
      .sort({ createdAt: -1 });

    res.status(200).json(applications);

  } catch (error) {
    console.error("GET MY APPLICATIONS ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET APPLICANTS FOR AN OPPORTUNITY
// ==========================================

const getOpportunityApplications = async (req, res) => {
  try {
    const { opportunityId } = req.params;

    if (!opportunityId) {
      return res.status(400).json({
        message: "Opportunity ID is required",
      });
    }

    const applications = await Application.find({
      opportunity: opportunityId,
    })
      .populate(
        "applicant",
        "name email college branch year profileImage"
      )
      .populate(
        "opportunity",
        "title organization type deadline"
      )
      .sort({ createdAt: -1 });

    res.status(200).json(applications);

  } catch (error) {
    console.error(
      "GET OPPORTUNITY APPLICATIONS ERROR:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// UPDATE APPLICATION STATUS
// ==========================================

const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    // Check status
    if (!status) {
      return res.status(400).json({
        message: "Status is required",
      });
    }

    const allowedStatuses = [
      "Pending",
      "Accepted",
      "Rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    // Find application
    const application =
      await Application.findById(applicationId)
        .populate(
          "opportunity",
          "title organization type deadline createdBy"
        )
        .populate(
          "applicant",
          "name email college branch year"
        );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    // Update status
    application.status = status;

    await application.save();

    // ==========================================
    // CREATE NOTIFICATION FOR APPLICANT
    // ==========================================

    let notificationType = null;
    let notificationMessage = null;

    if (status === "Accepted") {
      notificationType =
        "application_accepted";

      notificationMessage =
        `Your application for "${application.opportunity.title}" has been accepted!`;
    }

    if (status === "Rejected") {
      notificationType =
        "application_rejected";

      notificationMessage =
        `Your application for "${application.opportunity.title}" was rejected.`;
    }

    // Only create notification for
    // Accepted / Rejected
    if (
      notificationType &&
      notificationMessage
    ) {
      await Notification.create({
        recipient:
          application.applicant._id,

        sender:
          application.opportunity.createdBy,

        type: notificationType,

        message:
          notificationMessage,

        relatedId:
          application._id,
      });
    }

    // ==========================================
    // RETURN UPDATED APPLICATION
    // ==========================================

    const updatedApplication =
      await Application.findById(
        application._id
      )
        .populate(
          "opportunity",
          "title organization type deadline"
        )
        .populate(
          "applicant",
          "name email college branch year"
        );

    res.status(200).json({
      message:
        "Application status updated successfully",

      application:
        updatedApplication,
    });

  } catch (error) {
    console.error(
      "UPDATE APPLICATION STATUS ERROR:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};




// ==========================================
// WITHDRAW APPLICATION
// ==========================================

const withdrawApplication = async (req, res) => {
  try {
    const { applicationId } = req.params;

    const application = await Application.findById(
      applicationId
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    await Application.findByIdAndDelete(applicationId);

    res.status(200).json({
      message: "Application withdrawn successfully",
    });

  } catch (error) {
    console.error(
      "WITHDRAW APPLICATION ERROR:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  applyForOpportunity,
  getMyApplications,
  getOpportunityApplications,
  updateApplicationStatus,
  withdrawApplication,
};