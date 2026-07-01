import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/investments", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key not configured" });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Busca en internet las mejores y más actuales opciones de inversión de bajo riesgo en este momento (como CDTs, cuentas de ahorro de alto rendimiento, fondos indexados seguros). Da ejemplos concretos y actuales si puedes. Estructura la respuesta como un array de objetos JSON con 'title' y 'description'. No devuelvas markdown, solo el array JSON crudo.",
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          systemInstruction: "Eres un asesor financiero para personas principiantes. Debes usar un tono empático y fácil de entender. Tus recomendaciones deben enfocarse en el mínimo riesgo. Formatea la salida estrictamente como un arreglo JSON donde cada objeto tiene 'title' (string) y 'description' (string) y un 'iconType' (string: 'bank', 'trend', 'shield')."
        },
      });

      const data = JSON.parse(response.text.trim());
      res.json(data);
    } catch (error) {
      console.error("Error fetching investments:", error);
      res.status(500).json({ error: "Error fetching investment data" });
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
