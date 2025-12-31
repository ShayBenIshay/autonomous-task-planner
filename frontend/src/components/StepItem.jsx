const StepItem = ({ step, onToggle, planId }) => {
  const handleToggle = () => {
    const newStatus = step.status === "completed" ? "pending" : "completed";
    onToggle(planId, step.id, newStatus);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "0.75rem",
        padding: "0.75rem",
        marginBottom: "0.5rem",
        backgroundColor: "white",
        borderRadius: "4px",
        border: "1px solid #e0e0e0",
      }}
    >
      <input
        type="checkbox"
        checked={step.status === "completed"}
        onChange={handleToggle}
        style={{
          marginTop: "0.25rem",
          cursor: "pointer",
          width: "18px",
          height: "18px",
        }}
      />
      <label
        style={{
          flex: 1,
          cursor: "pointer",
          textDecoration: step.status === "completed" ? "line-through" : "none",
          color: step.status === "completed" ? "#888" : "#333",
          fontSize: "0.95rem",
        }}
        onClick={handleToggle}
      >
        {step.description}
      </label>
    </div>
  );
};

export default StepItem;
