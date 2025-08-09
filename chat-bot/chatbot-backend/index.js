// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { default: ModelClient, isUnexpected } = require("@azure-rest/ai-inference");
const { AzureKeyCredential } = require("@azure/core-auth");

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Inference API settings
const endpoint = "https://models.github.ai/inference";
const model = "gpt-4o"
const token = process.env.GITHUB_TOKEN;

const client = ModelClient(endpoint, new AzureKeyCredential(token));

app.get("/", (req, res) => {
  res.send("✅ Azure AI Inference API is working. Use POST /chat");
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage) {
    return res.status(400).json({ error: "No message provided" });
  }

  try {
    const response = await client.path("/chat/completions").post({
      body: {
        messages: [
          { role: "system", content: "" },
          { role: "user", content: userMessage }
        ],
        model: model
      }
    });

    if (isUnexpected(response)) {
      throw response.body.error;
    }

    const reply = response.body.choices[0].message.content.trim();
    res.json({ reply });
  } catch (error) {
    console.error("Azure AI Inference API error:", error);
    res.status(500).json({ error: error.message || "Azure API error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
