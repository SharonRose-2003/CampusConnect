const Opportunity = require("../models/Opportunity");

// ==========================================
// GET ALL OPPORTUNITIES
// ==========================================

const getAllOpportunities = async (req, res) => {
  try {
    const opportunities = await Opportunity.find()
      .populate("createdBy", "name college")
      .sort({ createdAt: -1 });

    res.status(200).json(opportunities);
  } catch (error) {
    console.error("GET OPPORTUNITIES ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET SINGLE OPPORTUNITY
// ==========================================

const getOpportunity = async (req, res) => {
  try {
    const { id } = req.params;

    const opportunity = await Opportunity.findById(id)
      .populate("createdBy", "name college")

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found",
      });
    }

    res.status(200).json(opportunity);
  } catch (error) {
    console.error("GET OPPORTUNITY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// CREATE OPPORTUNITY
// ==========================================

const createOpportunity = async (req, res) => {
  try {
    const {
      title,
      description,
      organization,
      type,
      location,
      deadline,
      link,
      skills,
      createdBy,
    } = req.body;

    // Check required fields
    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    if (!description) {
      return res.status(400).json({
        message: "Description is required",
      });
    }

    if (!type) {
      return res.status(400).json({
        message: "Type is required",
      });
    }

    if (!organization) {
      return res.status(400).json({
        message: "Organization is required",
      });
    }

    if (!link) {
      return res.status(400).json({
        message: "Application link is required",
      });
    }

    if (!deadline) {
      return res.status(400).json({
        message: "Deadline is required",
      });
    }

    if (!createdBy) {
      return res.status(400).json({
        message: "Creator information is missing",
      });
    }

    // Create opportunity
    const opportunity = await Opportunity.create({
      title,
      description,
      organization,
      type,
      location: location || "Online",
      deadline,
      link,
      skills: skills || [],
      createdBy,
    });

    // Populate creator information
    const populatedOpportunity =
      await Opportunity.findById(opportunity._id)
        .populate("createdBy", "name college");

    res.status(201).json({
      message: "Opportunity created successfully",
      opportunity: populatedOpportunity,
    });

  } catch (error) {
    console.error("CREATE OPPORTUNITY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// DELETE OPPORTUNITY
// ==========================================

const deleteOpportunity = async (req, res) => {
  try {
    const { id } = req.params;

    const opportunity = await Opportunity.findById(id);

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found",
      });
    }

    await Opportunity.findByIdAndDelete(id);

    res.status(200).json({
      message: "Opportunity deleted successfully",
    });

  } catch (error) {
    console.error("DELETE OPPORTUNITY ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


module.exports = {
  getAllOpportunities,
  getOpportunity,
  createOpportunity,
  deleteOpportunity,
};