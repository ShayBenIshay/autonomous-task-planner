# Autonomous Task Planner

A full-stack application that transforms high-level goals into structured, actionable execution plans using AI. Built with Node.js/Express backend and React frontend.

## Overview

This project was built as a simplified "AI agent" that reasons about user goals and outputs actionable steps. You can enter a goal like "Launch a SaaS landing page" and get back a detailed plan with 5-10 specific steps to achieve it.

The app features both a mock LLM mode (for testing without API costs) and real OpenAI integration, with a toggle to switch between them. When the OpenAI API key isn't configured, the toggle is disabled and users get a helpful message.

## Architecture

The application follows a clean separation between frontend and backend:

- **Backend**: Express.js API server with MongoDB for persistence
- **Frontend**: React SPA built with Vite
- **AI Integration**: Mock service for development/testing, OpenAI API for production

### Why MongoDB?

I chose MongoDB (via Mongoose) for a few reasons:

1. **Simplicity**: No need to run a separate database server - MongoDB can run locally or connect to MongoDB Atlas easily
2. **Flexibility**: The nested structure of plans with steps fits naturally with MongoDB documents
3. **Quick setup**: Perfect for a 4-6 hour assignment where we want to focus on functionality over infrastructure

That said, the schema is simple enough that migrating to PostgreSQL or another SQL database would be straightforward if needed.

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- (Optional) OpenAI API key for real LLM mode

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:

   ```env
   PORT=3001
   DATABASE_URL=mongodb://localhost:27017/task-planner
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   For MongoDB Atlas, use your connection string instead of the local URL.

4. Start the backend server:

   ```bash
   npm start
   ```

   Or for development with auto-reload:

   ```bash
   npm run dev
   ```

The backend will start on `http://localhost:3001`.

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy).

## How to Use

1. **Enter a goal**: Type something like "Launch a SaaS landing page" or "Learn React" in the input field
2. **Choose LLM mode**: Use the toggle to switch between Mock (default) and Real LLM modes
3. **Review your plan**: The app generates 5-10 actionable steps
4. **Track progress**: Check off steps as you complete them

## API Endpoints

- `POST /plans` - Create a new plan from a goal

  - Body: `{ "goal": "string", "useMock": boolean }`
  - Returns: Plan object with steps

- `GET /plans/:id` - Fetch a plan by ID

  - Returns: Plan object with all steps

- `PATCH /plans/:id/steps/:stepId` - Update step status

  - Body: `{ "status": "pending" | "completed" }`
  - Returns: Updated step object

- `GET /api/config` - Check if OpenAI API key is configured
  - Returns: `{ "hasApiKey": boolean }`

## Tradeoffs and Assumptions

### Tradeoffs Made

1. **MongoDB over SQL**: Chose MongoDB for faster setup, though SQL would be more traditional
2. **Mock-first approach**: Built mock LLM first to enable frontend/backend integration without API costs
3. **Simple error handling**: Basic error handling - production would need more robust retry logic and monitoring
4. **No authentication**: As per requirements, skipped auth to focus on core functionality

### Assumptions

1. **MongoDB is available**: Assumes MongoDB is running locally or accessible via connection string
2. **Single user**: No multi-user considerations (as per requirements)
3. **Local development**: Optimized for local development, not production deployment
4. **OpenAI API**: When using real LLM, assumes valid OpenAI API key with sufficient credits

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   └── database.js          # MongoDB schemas and connection
│   │   ├── services/
│   │   │   └── llmService.js        # Mock and real LLM implementations
│   │   ├── routes/
│   │   │   └── plans.js             # API route handlers
│   │   ├── middleware/
│   │   │   └── errorHandler.js      # Error handling middleware
│   │   └── server.js                # Express server setup
│   ├── package.json
│   └── .env                         # Environment variables (create this)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── GoalInput.jsx        # Goal input form
│   │   │   ├── PlanDisplay.jsx      # Plan display component
│   │   │   ├── StepItem.jsx         # Individual step component
│   │   │   └── LLMToggle.jsx       # Toggle between mock/real LLM
│   │   ├── services/
│   │   │   └── api.js               # API service layer
│   │   ├── App.jsx                  # Main app component
│   │   └── main.jsx                 # React entry point
│   ├── package.json
│   └── vite.config.js               # Vite configuration with proxy
└── README.md
```

## Development Notes

- The mock LLM uses keyword-based categorization to provide realistic responses
- Real LLM uses professional prompt engineering with few-shot examples
- Frontend uses Vite's proxy to avoid CORS issues during development
- Step status is persisted in MongoDB and updates in real-time

## Future Improvements

If I had more time, I'd add:

- Input validation on the frontend
- Better loading states and animations
- Plan history/listing page
- Export plans as PDF or markdown
- More sophisticated error recovery
- Unit and integration tests

But for a 4-6 hour assignment, I focused on getting the core functionality working well with clean, maintainable code.
