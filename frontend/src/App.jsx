import { useState } from "react";
import ClaimSearch from "./components/ClaimSearch";
import ClaimResult from "./components/ClaimResult";
import ErrorBanner from "./components/ErrorBanner";
import { fetchClaimById } from "./services/claimService";

function App() {
  const [claim, setClaim] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (id) => {
    setError("");
    setClaim(null);

    try {
      const res = await fetchClaimById(id);
      setClaim(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to connect to server");
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "420px" }}>
        <h3 className="text-center text-primary mb-4">
          QuickClaim Status Tracker
        </h3>

        <ClaimSearch onSearch={handleSearch} />
        <ErrorBanner message={error} />
        <ClaimResult claim={claim} />
      </div>
    </div>
  );
}

export default App;
