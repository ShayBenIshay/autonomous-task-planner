import { useState, useEffect } from "react";
import GoalInput from "./components/GoalInput";
import PlanDisplay from "./components/PlanDisplay";
import LLMToggle from "./components/LLMToggle";
import PlanModeToggle from "./components/PlanModeToggle";
import PreviousPlanDropdown from "./components/PreviousPlanDropdown";
import {
  createPlan,
  getPlan,
  updateStepStatus,
  checkApiKeyAvailability,
} from "./services/api";
import "./App.css";

function App() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [useMock, setUseMock] = useState(true);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [isCreatingNewPlan, setIsCreatingNewPlan] = useState(true);

  useEffect(() => {
    // Check API key availability on mount
    checkApiKeyAvailability().then(setHasApiKey);

    // Load toggle preference from localStorage
    const savedUseMock = localStorage.getItem("useMock");
    if (savedUseMock !== null) {
      setUseMock(savedUseMock === "true");
    }
  }, []);

  const handleCreatePlan = async (goal) => {
    setLoading(true);
    setError(null);

    try {
      const newPlan = await createPlan(goal, useMock);
      setPlan(newPlan);
    } catch (err) {
      setError(err.message || "Failed to create plan");
    } finally {
      setLoading(false);
    }
  };

  const handleStepToggle = async (planId, stepId, status) => {
    try {
      const updatedStep = await updateStepStatus(planId, stepId, status);
      setPlan((prevPlan) => ({
        ...prevPlan,
        steps: prevPlan.steps.map((step) =>
          step.id === stepId ? updatedStep : step
        ),
      }));
    } catch (err) {
      setError(err.message || "Failed to update step status");
    }
  };

  const handleToggleLLM = (newUseMock) => {
    if (!hasApiKey && !newUseMock) {
      return; // Prevent toggle if API key not available
    }
    setUseMock(newUseMock);
    localStorage.setItem("useMock", newUseMock.toString());
  };

  const handlePlanModeToggle = (creatingNew) => {
    setIsCreatingNewPlan(creatingNew);
    if (creatingNew) {
      setPlan(null); // Clear plan when switching to create mode
      setError(null);
    }
  };

  const handlePlanSelect = async (planId) => {
    setLoading(true);
    setError(null);

    try {
      const selectedPlan = await getPlan(planId);
      setPlan(selectedPlan);
    } catch (err) {
      setError(err.message || "Failed to load plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Autonomous Task Planner</h1>
        <p>Turn your goals into actionable step-by-step plans</p>
      </header>

      <main className="app-main">
        <PlanModeToggle
          isCreatingNewPlan={isCreatingNewPlan}
          onToggle={handlePlanModeToggle}
        />

        {isCreatingNewPlan && (
          <LLMToggle
            useMock={useMock}
            onToggle={handleToggleLLM}
            hasApiKey={hasApiKey}
          />
        )}

        {isCreatingNewPlan ? (
          <GoalInput onSubmit={handleCreatePlan} isLoading={loading} />
        ) : (
          <PreviousPlanDropdown onPlanSelect={handlePlanSelect} />
        )}

        {error && <div className="error-message">{error}</div>}

        {loading && <div className="loading">Generating your plan...</div>}

        {plan && !loading && (
          <PlanDisplay plan={plan} onStepToggle={handleStepToggle} />
        )}

        {!plan && !loading && !error && (
          <div className="empty-state">
            <p>Enter a goal above to generate your personalized action plan!</p>
            <p
              style={{ fontSize: "0.9rem", color: "#888", marginTop: "0.5rem" }}
            >
              Try: "Launch a SaaS landing page" or "Learn React"
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
