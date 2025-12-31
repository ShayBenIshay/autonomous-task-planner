import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const createPlan = async (goal, useMock = true) => {
  try {
    const response = await api.post("/plans", { goal, useMock });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create plan");
  }
};

export const getAllPlans = async () => {
  try {
    const response = await api.get("/plans");
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch plans");
  }
};

export const getPlan = async (id) => {
  try {
    const response = await api.get(`/plans/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch plan");
  }
};

export const updateStepStatus = async (planId, stepId, status) => {
  try {
    const response = await api.patch(`/plans/${planId}/steps/${stepId}`, {
      status,
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to update step status"
    );
  }
};

export const checkApiKeyAvailability = async () => {
  try {
    const response = await api.get("/api/config");
    return response.data.hasApiKey;
  } catch (error) {
    console.error("Failed to check API key availability:", error);
    return false;
  }
};
