// Mock LLM Service - generates realistic plans based on goal keywords

const generateId = (index) => `step-${index + 1}`;

const businessTemplates = {
  saas: [
    "Set up domain name and hosting provider (e.g., Vercel, Netlify)",
    "Design and implement landing page with hero section, features, and pricing",
    "Set up analytics tracking (Google Analytics or Plausible)",
    "Create email capture form and integrate with email service (Mailchimp, ConvertKit)",
    "Implement SEO basics: meta tags, sitemap, and structured data",
    "Set up payment processing integration (Stripe, PayPal)",
    "Create documentation and FAQ section",
    "Launch beta version and gather initial user feedback",
  ],
  landing: [
    "Define target audience and value proposition",
    "Create wireframes and design mockups",
    "Set up development environment and choose tech stack",
    "Build responsive landing page with mobile-first approach",
    "Implement conversion-optimized forms and CTAs",
    "Add social proof elements (testimonials, logos, metrics)",
    "Set up A/B testing framework",
    "Deploy and configure CDN for fast loading",
  ],
  startup: [
    "Validate business idea through market research",
    "Create minimum viable product (MVP)",
    "Set up legal structure (LLC, corporation)",
    "Develop go-to-market strategy",
    "Build initial customer base through networking",
    "Set up financial tracking and accounting system",
    "Create brand identity and marketing materials",
  ],
};

const technicalTemplates = {
  react: [
    "Install Node.js and npm/yarn package manager",
    "Create new React project using Vite: npm create vite@latest my-app -- --template react",
    "Learn JSX syntax and component structure",
    "Understand React hooks: useState, useEffect, useContext",
    "Practice building components: functional vs class components",
    "Learn state management patterns (props, context, or Redux)",
    "Build a small project (todo app, weather app)",
    "Deploy React app to Vercel or Netlify",
  ],
  learn: [
    "Set up learning environment and required tools",
    "Complete introductory tutorials and documentation",
    "Build small practice projects",
    "Join community forums and ask questions",
    "Read advanced topics and best practices",
    "Contribute to open source projects",
    "Create portfolio project showcasing skills",
  ],
  api: [
    "Design API endpoints and data models",
    "Set up Express.js server with routing",
    "Implement authentication and authorization",
    "Create database schema and models",
    "Write API endpoints with proper error handling",
    "Add input validation and sanitization",
    "Write API documentation (Swagger/OpenAPI)",
    "Test API endpoints with Postman or automated tests",
  ],
};

const personalTemplates = {
  blog: [
    "Choose blogging platform (WordPress, Ghost, or static site)",
    "Select domain name and set up hosting",
    "Design blog theme and customize appearance",
    "Write first 3-5 blog posts",
    "Set up SEO plugins and configure meta tags",
    "Create social media accounts for promotion",
    "Set up email newsletter for subscribers",
    "Establish content calendar and posting schedule",
  ],
  fitness: [
    "Set specific fitness goals and timeline",
    "Create weekly workout schedule",
    "Plan nutrition and meal prep strategy",
    "Find workout partner or accountability system",
    "Track progress with fitness app or journal",
    "Schedule regular check-ins and adjustments",
    "Celebrate milestones and maintain motivation",
  ],
};

const categorizeGoal = (goal) => {
  const lowerGoal = goal.toLowerCase();

  // Business goals
  if (
    lowerGoal.includes("saas") ||
    lowerGoal.includes("software as a service")
  ) {
    return { category: "business", type: "saas" };
  }
  if (lowerGoal.includes("landing page") || lowerGoal.includes("landing")) {
    return { category: "business", type: "landing" };
  }
  if (lowerGoal.includes("startup") || lowerGoal.includes("business")) {
    return { category: "business", type: "startup" };
  }

  // Technical goals
  if (lowerGoal.includes("react") || lowerGoal.includes("learn react")) {
    return { category: "technical", type: "react" };
  }
  if (lowerGoal.includes("api") || lowerGoal.includes("backend")) {
    return { category: "technical", type: "api" };
  }
  if (lowerGoal.includes("learn")) {
    return { category: "technical", type: "learn" };
  }

  // Personal goals
  if (lowerGoal.includes("blog")) {
    return { category: "personal", type: "blog" };
  }
  if (lowerGoal.includes("fitness") || lowerGoal.includes("exercise")) {
    return { category: "personal", type: "fitness" };
  }

  // Default to generic business
  return { category: "business", type: "startup" };
};

export const generatePlanWithMock = async (goal) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { category, type } = categorizeGoal(goal);

  let steps = [];

  if (category === "business" && businessTemplates[type]) {
    steps = businessTemplates[type];
  } else if (category === "technical" && technicalTemplates[type]) {
    steps = technicalTemplates[type];
  } else if (category === "personal" && personalTemplates[type]) {
    steps = personalTemplates[type];
  } else {
    // Generic fallback
    steps = [
      "Research and gather requirements",
      "Create initial plan and timeline",
      "Set up necessary tools and resources",
      "Begin implementation phase",
      "Test and iterate on results",
      "Gather feedback and make improvements",
      "Finalize and launch",
    ];
  }

  // Ensure 5-10 steps
  if (steps.length < 5) {
    steps.push(
      "Review and refine approach",
      "Document learnings and next steps"
    );
  }
  //STS - Summarize the steps instead of slicing
  if (steps.length > 10) {
    steps = steps.slice(0, 10);
  }

  return {
    steps: steps.map((description, index) => ({
      id: generateId(index),
      description,
      status: "pending",
      order_index: index,
    })),
  };
};

// Real LLM Service using OpenAI API with professional prompt engineering
const isOutOfScope = (goal) => {
  const lowerGoal = goal.toLowerCase();
  const outOfScopePatterns = [
    /make me rich/i,
    /cure cancer/i,
    /become famous/i,
    /get rich quick/i,
    /win the lottery/i,
    /immortal/i,
    /time travel/i,
  ];

  return outOfScopePatterns.some((pattern) => pattern.test(lowerGoal));
};

const createPrompt = (goal) => {
  return `You are an expert task planner specializing in breaking down complex goals into actionable, specific steps.

Goal: ${goal}

Your task is to generate 5-10 concise, actionable steps that will help achieve this goal.

Requirements:
- Each step must be independently actionable (not vague like "research" or "plan")
- Steps should be ordered logically and build upon each other
- Total steps: 5-10 (prefer 7-8 steps for most goals)
- Be specific to the goal provided - avoid generic advice
- Each step should be clear enough that someone could start working on it immediately

Examples of GOOD steps:
- "Set up React project with Vite using 'npm create vite@latest project-name -- --template react'"
- "Design database schema with tables: users, posts, comments"
- "Create wireframes for landing page with hero section, features, and pricing"
- "Set up Google Analytics tracking ID and add to website header"

Examples of BAD steps (too vague - avoid these):
- "Research the topic"
- "Plan the project"
- "Think about requirements"
- "Consider options"

Output format (JSON only, no markdown, no code blocks):
{
  "steps": [
    {
      "id": "step-1",
      "description": "Specific actionable step here",
      "status": "pending"
    }
  ]
}

Now generate steps for: ${goal}`;
};

export const generatePlanWithRealLLM = async (goal) => {
  // Check for out-of-scope goals
  if (isOutOfScope(goal)) {
    return {
      steps: [
        {
          id: "step-1",
          description:
            "I can help with actionable project goals. Could you rephrase your goal to be more specific?",
          status: "pending",
          order_index: 0,
        },
      ],
    };
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey || apiKey === "your_openai_api_key_here") {
    throw new Error("OpenAI API key not configured");
  }

  try {
    // Dynamic import to avoid requiring openai if not needed
    const { default: OpenAI } = await import("openai");
    const openai = new OpenAI({ apiKey });

    const prompt = createPrompt(goal);

    const completion = await openai.chat.completions.create({
      //STS - Which model to use?
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are an expert task planner. Always respond with valid JSON only, no markdown formatting, no code blocks.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      //STS - tweak the temperature
      temperature: 0.7,
      max_tokens: 1000,
    });

    const responseText =
      completion.choices[0]?.message?.content?.trim() || "{}";

    // Clean up response - remove markdown code blocks if present
    let cleanedResponse = responseText;
    if (cleanedResponse.startsWith("```json")) {
      cleanedResponse = cleanedResponse
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "");
    } else if (cleanedResponse.startsWith("```")) {
      cleanedResponse = cleanedResponse.replace(/```\n?/g, "");
    }

    let parsed;
    try {
      parsed = JSON.parse(cleanedResponse);
    } catch (parseError) {
      // Retry with a more structured prompt if parsing fails
      console.error("Failed to parse LLM response, retrying...", parseError);
      const retryCompletion = await openai.chat.completions.create({
        //STS - consider using a different model for retries
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You must respond with ONLY valid JSON. No explanations, no markdown, no code blocks. Just the JSON object.",
          },
          {
            role: "user",
            content: `${prompt}\n\nRemember: Respond with ONLY the JSON object, nothing else.`,
          },
        ],
        //STS - tweak the temperature for retries?
        temperature: 0.3,
        max_tokens: 1000,
      });

      const retryText =
        retryCompletion.choices[0]?.message?.content?.trim() || "{}";
      let cleanedRetry = retryText
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "");
      parsed = JSON.parse(cleanedRetry);
    }

    // Validate and format response
    if (!parsed.steps || !Array.isArray(parsed.steps)) {
      throw new Error("Invalid response format from LLM");
    }

    // Ensure steps have correct format and 5-10 steps
    //STS - Summarize the steps instead of slicing
    let steps = parsed.steps
      .filter((step) => step.description && step.description.trim().length > 0)
      .slice(0, 10)
      .map((step, index) => ({
        id: step.id || generateId(index),
        description: step.description.trim(),
        status: step.status || "pending",
        order_index: step.order_index !== undefined ? step.order_index : index,
      }));

    // Ensure minimum 5 steps
    if (steps.length < 5) {
      throw new Error("LLM generated fewer than 5 steps");
    }

    return { steps };
  } catch (error) {
    console.error("OpenAI API error:", error);

    if (error.message.includes("API key")) {
      throw new Error("OpenAI API key not configured or invalid");
    }

    if (error.message.includes("rate limit")) {
      throw new Error(
        "OpenAI API rate limit exceeded. Please try again later."
      );
    }

    throw new Error(`Failed to generate plan: ${error.message}`);
  }
};
