const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema(
  {
    policyNumber: {
      type: String,
      required: true,
    },
    claimAmount: {
      type: Number,
      required: true,
    },
    accidentLocation: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    documentUrl: {
      type: String,
    },
    fraudScore: {
      type: Number,
      default: 0,
    },
    riskLevel: {
      type: String,
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Claim", claimSchema);