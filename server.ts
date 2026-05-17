import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;
const isProd = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  app.use(express.json());

  // Gemini Setup
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  // AI Recommendation Endpoint
  app.post("/api/ai/recommendations", async (req, res) => {
    try {
      const { memberData, goal } = req.body;
      const prompt = `As a professional gym ERP assistant, generate a personalized workout or diet plan for a member with the following data: ${JSON.stringify(memberData)}. Goal: ${goal}. Format the response as JSON with "title", "focus", and "plan" (array of items).`;
      
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      // Basic JSON extraction from markdown if model returns it
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const data = jsonMatch ? JSON.parse(jsonMatch[0]) : { plan: [text] };
      
      res.json(data);
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  // Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite Middleware or Static Serving
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aura Fitness ERP Server running on http://localhost:${PORT}`);
  });
}

startServer();
