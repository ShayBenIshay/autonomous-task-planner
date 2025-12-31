import { useState } from "react";

const GoalInput = ({ onSubmit, isLoading }) => {
  const [goal, setGoal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (goal.trim()) {
      onSubmit(goal.trim());
      setGoal("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Enter your goal (e.g., Launch a SaaS landing page)"
          disabled={isLoading}
          style={{
            flex: 1,
            padding: "0.75rem",
            fontSize: "1rem",
            border: "1px solid #ddd",
            borderRadius: "4px",
            outline: "none",
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !goal.trim()}
          style={{
            padding: "0.75rem 1.5rem",
            fontSize: "1rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: isLoading || !goal.trim() ? "not-allowed" : "pointer",
            opacity: isLoading || !goal.trim() ? 0.6 : 1,
          }}
        >
          {isLoading ? "Creating..." : "Create Plan"}
        </button>
      </div>
    </form>
  );
};

export default GoalInput;
