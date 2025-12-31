import StepItem from "./StepItem";

const PlanDisplay = ({ plan, onStepToggle }) => {
  if (!plan) return null;

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "1.5rem",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        marginTop: "2rem",
      }}
    >
      <h2
        style={{
          marginBottom: "1rem",
          fontSize: "1.5rem",
          color: "#333",
        }}
      >
        {plan.goal}
      </h2>

      {plan.steps && plan.steps.length > 0 ? (
        <div>
          <h3
            style={{
              marginBottom: "1rem",
              fontSize: "1.1rem",
              color: "#666",
              fontWeight: "normal",
            }}
          >
            Steps ({plan.steps.filter((s) => s.status === "completed").length} /{" "}
            {plan.steps.length} completed)
          </h3>
          <div>
            {plan.steps.map((step) => (
              <StepItem
                key={step.id}
                step={step}
                planId={plan.id}
                onToggle={onStepToggle}
              />
            ))}
          </div>
        </div>
      ) : (
        <p style={{ color: "#888" }}>No steps available</p>
      )}
    </div>
  );
};

export default PlanDisplay;
