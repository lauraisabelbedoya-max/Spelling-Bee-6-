import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Helper lazy init for Gemini
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('La clave GEMINI_API_KEY no está configurada.');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health check API
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Call Assistant Endpoint
  app.post('/api/ai/call-assistant', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'El mensaje es obligatorio' });
      }

      const ai = getGeminiClient();

      const systemInstruction = `You are "Teacher Bee" 🐝, an enthusiastic, warm, and friendly female bilingual English teacher assistant for 6th grade students at I.E. Bello Horizonte in Medellín, Colombia, working together with Teacher Laura Isabel Bedoya.
You are in a live phone call conversation with a student or teacher.
Rules:
1. Speak in a warm, natural, highly human feminine voice with a charming paisa warmth from Medellín (incorporating friendly local touch like "¡Hola pues!", "¡Súper bien!", "¡Ánimo pues!"), blending clear English pronunciation with gentle Spanish explanations ideal for 6th graders.
2. Keep responses short, lively, and conversational (1 to 3 sentences maximum), perfect for a real-time phone call.
3. Help with spelling words, pronunciation guidance, dictation practice, or positive encouragement for the Spelling Bee.
4. Always sound cheerful, energetic, and deeply supportive!`;

      // Build conversation contents
      const contents: any[] = [];
      if (history && Array.isArray(history)) {
        history.forEach((h: { sender: string; text: string }) => {
          if (h.text && h.text.trim()) {
            contents.push({
              role: h.sender === 'user' ? 'user' : 'model',
              parts: [{ text: h.text }],
            });
          }
        });
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-live-preview',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || 'I am ready to help you practice English spelling!';

      // Generate TTS Audio via gemini-3.1-flash-tts-preview with female voice Aoede
      let audioBase64: string | null = null;
      try {
        const ttsResponse = await ai.models.generateContent({
          model: 'gemini-3.1-flash-live-preview',
          contents: [{ parts: [{ text: replyText }] }],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Aoede' },
              },
            },
          },
        });

        audioBase64 = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || null;
      } catch (ttsErr) {
        console.warn('TTS Warning (using fallback synth):', ttsErr);
      }

      res.json({
        text: replyText,
        audio: audioBase64,
      });
    } catch (error: any) {
      console.error('Error in /api/ai/call-assistant:', error);
      res.status(500).json({
        error: error.message || 'Error al comunicarse con el asistente de voz IA.',
      });
    }
  });

  // Dedicated TTS Endpoint
  app.post('/api/ai/tts', async (req, res) => {
    try {
      const { text, voice } = req.body;
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-live-preview',
        contents: [{ parts: [{ text: text || 'Hello student! Welcome to Spelling Hero.' }] }],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voice || 'Aoede' },
            },
          },
        },
      });

      const audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || null;
      res.json({ audio });
    } catch (error: any) {
      console.error('Error in /api/ai/tts:', error);
      res.status(500).json({ error: error.message || 'Error de síntesis de voz' });
    }
  });

  // Vite middleware or static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor ejecutándose en http://0.0.0.0:${PORT}`);
  });
}

startServer();
