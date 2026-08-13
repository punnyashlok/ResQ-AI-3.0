import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client if API key is present
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({
      status: "online",
      system: "ResQ-AI Disaster Intelligence Platform",
      timestamp: new Date().toISOString(),
      port: PORT,
      geminiActive: !!ai,
    });
  });

  // AI Mission Briefing Endpoint
  app.post("/api/ai/briefing", async (req, res) => {
    try {
      const { incidentName, disasterType, affectedSector, severity, roadAccess, survivorsDetected } = req.body;

      if (!ai) {
        // Fallback response if GEMINI_API_KEY is not configured
        return res.json({
          success: true,
          source: "local-tactical-engine",
          briefing: `[TACTICAL ANALYSIS REPORT - ${incidentName || "SECTOR 04"}]\n` +
            `Disaster Type: ${disasterType || "Flood & Structural Damage"}\n` +
            `Urgency Index: HIGH (${severity || "92%"})\n\n` +
            `1. SITUATION SUMMARY: Severe damage detected across primary transit corridors and residential sectors. Main bridge access degraded by 65%.\n` +
            `2. SURVIVOR VECTOR: ${survivorsDetected || "14 potential survivors"} localized in high-ground structural fragments.\n` +
            `3. RECOMMENDED ACTION: Dispatch amphibious SAR Team Alpha to Sector 04-B. Establish secondary landing zone at Coordinates 37°46'29"N 122°25'09"W. Clear debris on North Access Road.`,
          metrics: {
            confidence: 94.6,
            urgencyScore: 9.2,
            recommendedUnits: ["SAR-ALPHA", "UAV-SCAN-02", "HELO-MEDEVAC"],
          },
        });
      }

      const prompt = `You are ResQ-AI, an advanced AI-powered disaster response tactical intelligence officer.
Generate a concise, authoritative, professional 3-paragraph tactical mission briefing for emergency command teams.

Incident Data:
- Incident Name: ${incidentName || "Operation Coastal Surge"}
- Disaster Type: ${disasterType || "Severe Flood & Structural Collapse"}
- Target Sector: ${affectedSector || "Zone 04 - Urban Waterfront"}
- Damage Severity: ${severity || "88% Severe"}
- Road Accessibility: ${roadAccess || "35% Passable"}
- Survivor Signatures: ${survivorsDetected || "14 heat signatures confirmed"}

Format the output cleanly with headings:
[TACTICAL MISSION BRIEFING]
1. IMMEDIATE SITUATION ASSESSMENT
2. CRITICAL RISKS & INFRASTRUCTURE BOTTLENECKS
3. TACTICAL DISPATCH & RESOURCE PRIORITIZATION`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are ResQ-AI, a military-grade disaster intelligence system. Keep responses tactical, sharp, precise, and highly actionable without fluff.",
          temperature: 0.2,
        },
      });

      const briefingText = response.text || "Tactical briefing generation complete.";

      res.json({
        success: true,
        source: "gemini-2.5-flash",
        briefing: briefingText,
        metrics: {
          confidence: 96.8,
          urgencyScore: 9.5,
          recommendedUnits: ["SAR-ALPHA", "UAV-RECON-04", "LOGISTICS-BRAVO"],
        },
      });
    } catch (error: any) {
      console.error("AI Briefing Generation Error:", error);
      res.status(500).json({
        error: "Failed to generate AI mission briefing",
        message: error.message,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`ResQ-AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
