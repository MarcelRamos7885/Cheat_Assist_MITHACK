import 'dotenv/config';
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function askLLM(transcript, context) {
  const SYSTEM = `You are Cheat Assist: concise, coding-aware. Use ONLY the CONTEXT.`;

  const res = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM },
      { role: "user", content: `CONTEXT:\n${context}\n\nQUESTION:\n${transcript}` }
    ]
  });

  console.log("Answer:", res.choices[0].message.content);
}

// Quick test run
askLLM("What does this function do?", "function greet(name){return 'Hello '+name;}");
