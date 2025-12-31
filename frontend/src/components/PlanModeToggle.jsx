const PlanModeToggle = ({ isCreatingNewPlan, onToggle }) => {
  return (
    <div
      style={{
        marginBottom: "1.5rem",
        padding: "1rem",
        backgroundColor: "white",
        borderRadius: "4px",
        border: "1px solid #e0e0e0",
      }}
    >
      <span style={{ fontSize: "0.9rem", color: "#666", marginRight: "1rem" }}>
        Mode:
      </span>
      <div style={{ display: "flex", gap: "1.5rem", marginTop: "0.5rem" }}>
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            cursor: "pointer",
          }}
        >
          <input
            type="radio"
            name="planMode"
            value="create"
            checked={isCreatingNewPlan}
            onChange={() => onToggle(true)}
            style={{
              cursor: "pointer",
            }}
          />
          <span style={{ fontSize: "0.9rem" }}>Create Plan</span>
        </label>
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            cursor: "pointer",
          }}
        >
          <input
            type="radio"
            name="planMode"
            value="continue"
            checked={!isCreatingNewPlan}
            onChange={() => onToggle(false)}
            style={{
              cursor: "pointer",
            }}
          />
          <span style={{ fontSize: "0.9rem" }}>Continue Previous Plan</span>
        </label>
      </div>
    </div>
  );
};

export default PlanModeToggle;
