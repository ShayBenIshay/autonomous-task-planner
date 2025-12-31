import { useState, useEffect } from "react";
import { getAllPlans } from "../services/api";

const PreviousPlanDropdown = ({ onPlanSelect }) => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState("");

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const plansData = await getAllPlans();
        setPlans(plansData);
      } catch (err) {
        setError(err.message || "Failed to load plans");
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const handleSelect = (e) => {
    const planId = e.target.value;
    setSelectedPlanId(planId);
    if (planId) {
      onPlanSelect(planId);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div
        style={{
          padding: "1rem",
          textAlign: "center",
          color: "#666",
          fontSize: "0.9rem",
        }}
      >
        Loading previous plans...
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          padding: "1rem",
          backgroundColor: "#fee",
          color: "#c33",
          borderRadius: "4px",
          fontSize: "0.9rem",
        }}
      >
        {error}
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div
        style={{
          padding: "1rem",
          textAlign: "center",
          color: "#888",
          fontSize: "0.9rem",
          backgroundColor: "white",
          borderRadius: "4px",
          border: "1px solid #e0e0e0",
        }}
      >
        No previous plans found. Create a new plan to get started!
      </div>
    );
  }

  return (
    <div style={{ marginBottom: "2rem" }}>
      <label
        style={{
          display: "block",
          marginBottom: "0.5rem",
          fontSize: "0.9rem",
          color: "#666",
          fontWeight: "500",
        }}
      >
        Select a previous plan:
      </label>
      <select
        value={selectedPlanId}
        onChange={handleSelect}
        style={{
          width: "100%",
          padding: "0.75rem",
          fontSize: "1rem",
          border: "1px solid #ddd",
          borderRadius: "4px",
          backgroundColor: "white",
          cursor: "pointer",
          outline: "none",
        }}
      >
        <option value="">-- Choose a plan --</option>
        {plans.map((plan) => (
          <option key={plan.id} value={plan.id}>
            {plan.goal} - {formatDate(plan.created_at)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PreviousPlanDropdown;
