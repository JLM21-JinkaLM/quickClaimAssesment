const claims = require("../data/claimsData");

exports.getClaimById = (req, res) => {
  const claimId = req.params.id.trim();

  const claim = claims.find(c => c.id.toLowerCase() === claimId.toLowerCase());

  if (!claim) {
    return res.status(404).json({ message: "Claim not found" });
  }

  res.status(200).json(claim);
};
