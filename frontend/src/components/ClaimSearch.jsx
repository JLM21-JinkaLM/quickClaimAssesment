import { useState } from "react";

const ClaimSearch = ({ onSearch }) => {
  const [claimId, setClaimId] = useState("");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!claimId.trim()) {
      setError("Claim ID is required");
      return;
    }

    if (!/^[a-zA-Z0-9]+$/.test(claimId)) {
      setError("Claim ID must be alphanumeric");
      return;
    }

    setError("");
    onSearch(claimId.trim());
  };

  return (
    <div className="mb-3">
      <label className="form-label">Enter Claim ID</label>

      <input
        type="text"
        className="form-control"
        placeholder="CLM1001"
        value={claimId}
        onChange={(e) => setClaimId(e.target.value)}
      />

      {error && <small className="text-danger">{error}</small>}

      <button
        className="btn btn-primary w-100 mt-3"
        onClick={handleSearch}
      >
        Check Status
      </button>
    </div>
  );
};

export default ClaimSearch;
