import express from "express";
import { Plan } from "../models/database.js";
import {
  generatePlanWithMock,
  generatePlanWithRealLLM,
} from "../services/llmService.js";

const router = express.Router();

// GET /api/config - Check if OpenAI API key is available
router.get("/config", (req, res) => {
  const hasApiKey =
    !!process.env.OPENAI_API_KEY &&
    process.env.OPENAI_API_KEY !== "your_openai_api_key_here";
  res.json({ hasApiKey });
});

// GET /plans - List all plans (for dropdown)
router.get("/", async (req, res, next) => {
  try {
    const plans = await Plan.find({})
      .select("_id goal created_at")
      .sort({ created_at: -1 })
      .lean();

    res.json(
      plans.map((plan) => ({
        id: plan._id.toString(),
        goal: plan.goal,
        created_at: plan.created_at,
      }))
    );
  } catch (error) {
    next(error);
  }
});

// POST /plans - Create a new plan from a goal
router.post("/", async (req, res, next) => {
  try {
    const { goal, useMock = true } = req.body;

    if (!goal || typeof goal !== "string" || goal.trim().length === 0) {
      return res.status(400).json({
        error: "Validation Error",
        message: "Goal is required and must be a non-empty string",
      });
    }

    // Use mock or real LLM based on useMock parameter
    let steps;
    try {
      if (useMock) {
        const result = await generatePlanWithMock(goal.trim());
        steps = result.steps;
      } else {
        const result = await generatePlanWithRealLLM(goal.trim());
        steps = result.steps;
      }
    } catch (error) {
      // Fallback to mock if real LLM fails
      console.error("LLM generation error:", error);
      if (!useMock) {
        const result = await generatePlanWithMock(goal.trim());
        steps = result.steps;
      } else {
        throw error;
      }
    }

    const plan = new Plan({
      goal: goal.trim(),
      steps,
    });

    await plan.save();

    res.status(201).json({
      id: plan._id.toString(),
      goal: plan.goal,
      steps: plan.steps.map((step) => ({
        id: step._id.toString(),
        description: step.description,
        status: step.status,
      })),
      created_at: plan.created_at,
    });
  } catch (error) {
    next(error);
  }
});

// GET /plans/:id - Fetch a plan by ID
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const plan = await Plan.findById(id);

    if (!plan) {
      return res.status(404).json({
        error: "Not Found",
        message: "Plan not found",
      });
    }

    res.json({
      id: plan._id.toString(),
      goal: plan.goal,
      steps: plan.steps.map((step) => ({
        id: step._id.toString(),
        description: step.description,
        status: step.status,
      })),
      created_at: plan.created_at,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /plans/:id/steps/:stepId - Update step status
router.patch("/:id/steps/:stepId", async (req, res, next) => {
  try {
    const { id, stepId } = req.params;
    const { status } = req.body;

    if (!status || !["pending", "completed"].includes(status)) {
      return res.status(400).json({
        error: "Validation Error",
        message: 'Status must be either "pending" or "completed"',
      });
    }

    const plan = await Plan.findById(id);

    if (!plan) {
      return res.status(404).json({
        error: "Not Found",
        message: "Plan not found",
      });
    }

    const step = plan.steps.id(stepId);

    if (!step) {
      return res.status(404).json({
        error: "Not Found",
        message: "Step not found",
      });
    }

    step.status = status;
    await plan.save();

    res.json({
      id: step._id.toString(),
      description: step.description,
      status: step.status,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
