import mongoose from "mongoose";

const stepSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
    order_index: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: false,
    _id: true,
  }
);

const planSchema = new mongoose.Schema(
  {
    goal: {
      type: String,
      required: true,
    },
    steps: [stepSchema],
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: false },
  }
);

export const Plan = mongoose.model("Plan", planSchema);

export const connectDatabase = async () => {
  try {
    const mongoUri =
      process.env.DATABASE_URL || "mongodb://localhost:27017/task-planner";
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Database connection error:", error);
    throw error;
  }
};
