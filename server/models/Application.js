const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    opportunity: {

      type: mongoose.Schema.Types.ObjectId,
      ref: "Opportunity",
      required: true,
    },

    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Application = mongoose.model(
  "Application",
  applicationSchema
);

module.exports = Application;