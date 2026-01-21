import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("."));


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/plan", async (req, res) => {
  try {
    const { subjects, hours, exam, weak } = req.body;

    const prompt = `
You are an expert academic planner.

Create a personalized daily study schedule using:
Subjects: ${subjects}
Study hours per day: ${hours}
Exam date: ${exam}
Weak subjects: ${weak}

Rules:
- Prioritize weak subjects
- Balance workload
- Include short breaks
- Add revision every 3 days
Output format rules:
- Use clear headings like: Day 1, Day 2
- Use bullet points (•)
- Do NOT use markdown symbols like ### or **
- Keep spacing clean


Output format:
Day-wise bullet points
`;

    const response = await openai.responses.create({
  model: "gpt-4.1-mini",
  input: prompt
});

res.json({
  plan: response.output_text
});

  } catch (error) {
    res.status(500).json({ error: "AI generation failed" });
  }
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
