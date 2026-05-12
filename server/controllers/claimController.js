const Claim = require("../models/Claim");
const axios = require("axios");

const createClaim = async (req, res) => {
  try {
    const { policyNumber, claimAmount, accidentLocation, description } = req.body;

    const mlResponse = await axios.post("http://127.0.0.1:9000/predict", {
      claimAmount,
    });

    const { fraudScore, riskLevel, reasons } = mlResponse.data;

    const claim = await Claim.create({
      policyNumber,
      claimAmount,
      accidentLocation,
      description,
      documentUrl: req.file ? req.file.path : "",
      fraudScore,
      riskLevel,
    });

    res.status(201).json({
      message: "Claim submitted successfully",
      claim,
      reasons,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Claim submission failed",
      error,
    });
  }
};

module.exports = { createClaim };