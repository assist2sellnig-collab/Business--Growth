import express from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

// API route for Gemini AI generation
app.post('/api/ai/generate', async (req, res) => {
  try {
    const { prompt, systemInstruction, apiKey } = req.body;
    const activeKey = apiKey || process.env.GEMINI_API_KEY;

    if (!activeKey) {
      return res.status(400).json({ error: 'Gemini API key not configured. Please add your API key in Settings or set GEMINI_API_KEY.' });
    }

    const ai = new GoogleGenAI({ apiKey: activeKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || 'You are an elite Nigerian market intelligence specialist, business growth strategist, and CRM product architect.',
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate AI response' });
  }
});

async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Business Growth Engine server running on http://localhost:${PORT}`);
  });
}

startServer();
