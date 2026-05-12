const express = require("express");
const upload = require("../middleware/upload");
const { createClaim } = require("../controllers/claimController");

const router = express.Router();

router.post("/submit", upload.single("document"), createClaim);

module.exports = router;