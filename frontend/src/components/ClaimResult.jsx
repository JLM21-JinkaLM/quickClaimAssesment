const statusMap = {
  APPROVED: "success",
  SUBMITTED: "info",
  REJECTED: "danger",
};

const ClaimResult = ({ claim }) => {
  if (!claim) return null;

  return (
    <div className="mt-4 border-top pt-3">
      <h6 className="text-secondary mb-3">Claim Details</h6>

      <p><b>Claim ID:</b> {claim.id}</p>
      <p><b>Policy Number:</b> {claim.policyNumber}</p>
      <p><b>Amount:</b> ₹{claim.amount}</p>

      <span className={`badge bg-${statusMap[claim.status]}`}>
        {claim.status}
      </span>
    </div>
  );
};

export default ClaimResult;
