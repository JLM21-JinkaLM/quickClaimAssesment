const express = require("express");
const router = express.Router();
const { getClaimById } = require("../controllers/claimController");

router.get("/:id", getClaimById);

module.exports = router;
