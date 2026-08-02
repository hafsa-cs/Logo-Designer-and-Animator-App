import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, GenerateVideosOperation, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '25mb' }));

// Initialize GoogleGenAI server-side with User-Agent header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is missing.');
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

// API Endpoint 1: Generate Logo Concepts & SVG code using Gemini 3.6 Flash
app.post('/api/generate-concepts', async (req, res) => {
  try {
    const { companyName, tagline, industry, style, colorPalette, description } = req.body;
    if (!companyName) {
      return res.status(400).json({ error: 'Company name is required.' });
    }

    const ai = getGeminiClient();

    const systemPrompt = `You are an elite master brand identity designer and vector graphics artist.
Create 3 distinct, creative, and modern logo concepts for a company named "${companyName}" with tagline "${tagline || ''}".
Industry: ${industry}
Visual Style: ${style}
Color Preference: ${colorPalette}
Description/Idea: ${description}

Requirements for each concept:
1. Title and visual metaphor narrative.
2. A harmonious color palette (4 hex color codes).
3. Font pairing recommendations.
4. Clean, valid, responsive animated SVG vector string for preview.
   - SVG must be 400x400 viewBox ("0 0 400 400"), xmlns="http://www.w3.org/2000/svg".
   - Include inline <style> with CSS keyframe animations (pulse, draw lines, gradient shift, or subtle floating).
   - Use high-quality geometry, linearGradients/radialGradients, clean paths, and crisp typography for "${companyName}".
   - Ensure text is readable and crisp.
5. High-resolution raster prompt for Gemini image generation (describing photorealistic/render details, clean background, 8k resolution logo design).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: systemPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              visualMetaphor: { type: Type.STRING },
              colorPalette: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              fontPairing: {
                type: Type.OBJECT,
                properties: {
                  heading: { type: Type.STRING },
                  subtext: { type: Type.STRING },
                },
              },
              symbolIcon: { type: Type.STRING },
              svgCode: { type: Type.STRING },
              rasterPrompt: { type: Type.STRING },
            },
            required: ['id', 'title', 'description', 'visualMetaphor', 'colorPalette', 'svgCode', 'rasterPrompt'],
          },
        },
      },
    });

    const concepts = JSON.parse(response.text || '[]');
    res.json({ concepts });
  } catch (error: any) {
    console.error('Error generating logo concepts:', error);
    res.status(500).json({ error: error.message || 'Failed to generate logo concepts.' });
  }
});

// API Endpoint 1b: Iterate / Refine a Logo Concept using Gemini 3.6 Flash
app.post('/api/iterate-concept', async (req, res) => {
  try {
    const { baseConcept, request: companyReq, userPrompt } = req.body;
    if (!baseConcept || !userPrompt) {
      return res.status(400).json({ error: 'Base concept and user prompt are required.' });
    }

    const ai = getGeminiClient();

    const systemPrompt = `You are an expert brand identity designer iterating on an existing logo concept.
Company Name: "${companyReq?.companyName || 'Brand'}"
Tagline: "${companyReq?.tagline || ''}"
Industry: ${companyReq?.industry || 'General'}

ORIGINAL CONCEPT:
- Title: ${baseConcept.title}
- Description: ${baseConcept.description}
- Visual Metaphor: ${baseConcept.visualMetaphor}
- Current Color Palette: ${baseConcept.colorPalette?.join(', ')}
- Current Font Pairing: Heading: ${baseConcept.fontPairing?.heading}, Subtext: ${baseConcept.fontPairing?.subtext}

USER ITERATION INSTRUCTION:
"${userPrompt}"

Generate 2 distinct, refined alternative variations of this concept that directly incorporate the user's feedback while maintaining high design standards.

Requirements for each variation:
1. Title and updated narrative.
2. Harmonious color palette (4 hex color codes).
3. Font pairing recommendations.
4. Clean, valid, responsive animated SVG vector string (viewBox "0 0 400 400", xmlns="http://www.w3.org/2000/svg").
   - Include inline <style> with CSS keyframe animations.
   - Crisp geometry, gradients, clean paths, readable typography for "${companyReq?.companyName || 'Brand'}".
5. High-resolution raster prompt for Gemini image generation describing photorealistic render details.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: systemPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              visualMetaphor: { type: Type.STRING },
              colorPalette: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              fontPairing: {
                type: Type.OBJECT,
                properties: {
                  heading: { type: Type.STRING },
                  subtext: { type: Type.STRING },
                },
              },
              symbolIcon: { type: Type.STRING },
              svgCode: { type: Type.STRING },
              rasterPrompt: { type: Type.STRING },
            },
            required: ['id', 'title', 'description', 'visualMetaphor', 'colorPalette', 'svgCode', 'rasterPrompt'],
          },
        },
      },
    });

    const concepts = JSON.parse(response.text || '[]');
    res.json({ concepts });
  } catch (error: any) {
    console.error('Error iterating logo concept:', error);
    res.status(500).json({ error: error.message || 'Failed to iterate logo concept.' });
  }
});

// API Endpoint 2: High-Quality Image Logo Generation (gemini-3-pro-image or gemini-3.1-flash-image)
app.post('/api/generate-image-logo', async (req, res) => {
  try {
    const { prompt, aspectRatio = '1:1', imageSize = '1K' } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getGeminiClient();

    // Prefer gemini-3-pro-image for high-quality logo render
    let modelName = 'gemini-3-pro-image';
    
    // Fallback if needed or execute generateContent
    let response;
    try {
      response = await ai.models.generateContent({
        model: modelName,
        contents: {
          parts: [{ text: `Professional vector logo design, isolated on dark neutral background, high resolution, centered composition: ${prompt}` }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: imageSize as any,
          },
        },
      });
    } catch (e: any) {
      // Fallback to gemini-3.1-flash-image
      modelName = 'gemini-3.1-flash-image';
      response = await ai.models.generateContent({
        model: modelName,
        contents: {
          parts: [{ text: `Professional vector logo design, isolated on dark neutral background, high resolution, centered composition: ${prompt}` }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: imageSize as any,
          },
        },
      });
    }

    let imageUrl = '';
    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType || 'image/png';
          imageUrl = `data:${mime};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      return res.status(500).json({ error: 'No image generated in model response.' });
    }

    res.json({ imageUrl, modelUsed: modelName });
  } catch (error: any) {
    console.error('Error generating image logo:', error);
    res.status(500).json({ error: error.message || 'Failed to generate image logo.' });
  }
});

// API Endpoint 3: Veo Video Animation - Start Generation
app.post('/api/generate-video', async (req, res) => {
  try {
    const { prompt, imageBase64, mimeType = 'image/png', aspectRatio = '16:9' } = req.body;
    const ai = getGeminiClient();

    let videoPayload: any = {
      model: 'veo-3.1-lite-generate-preview',
      prompt: prompt || 'Animate this company logo into a breathtaking 3D motion reveal with specular light sweeps, glowing particles, and fluid metallic motion',
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio as any,
      },
    };

    if (imageBase64) {
      // Strip base64 prefix if present
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      videoPayload.image = {
        imageBytes: cleanBase64,
        mimeType: mimeType,
      };
    }

    const operation = await ai.models.generateVideos(videoPayload);
    res.json({ operationName: operation.name });
  } catch (error: any) {
    console.error('Error starting video generation:', error);
    res.status(500).json({ error: error.message || 'Failed to initiate video generation.' });
  }
});

// API Endpoint 4: Veo Video Animation - Check Status
app.post('/api/video-status', async (req, res) => {
  try {
    const { operationName } = req.body;
    if (!operationName) {
      return res.status(400).json({ error: 'Operation name is required' });
    }

    const ai = getGeminiClient();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    res.json({
      done: Boolean(updated.done),
      error: updated.error ? String(updated.error) : undefined,
    });
  } catch (error: any) {
    console.error('Error checking video status:', error);
    res.status(500).json({ error: error.message || 'Failed to check video status.' });
  }
});

// API Endpoint 5: Veo Video Animation - Download Video
app.post('/api/video-download', async (req, res) => {
  try {
    const { operationName } = req.body;
    if (!operationName) {
      return res.status(400).json({ error: 'Operation name is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'Missing GEMINI_API_KEY' });
    }

    const ai = getGeminiClient();
    const op = new GenerateVideosOperation();
    op.name = operationName;

    const updated = await ai.operations.getVideosOperation({ operation: op });
    const uri = updated.response?.generatedVideos?.[0]?.video?.uri;

    if (!uri) {
      return res.status(404).json({ error: 'Video URI not found in operation result.' });
    }

    const videoRes = await fetch(uri, {
      headers: { 'x-goog-api-key': apiKey },
    });

    if (!videoRes.ok) {
      return res.status(videoRes.status).json({ error: 'Failed to download video stream from Google Cloud.' });
    }

    res.setHeader('Content-Type', 'video/mp4');
    
    // Stream video to client
    if (videoRes.body) {
      const reader = videoRes.body.getReader();
      const streamData = async () => {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(Buffer.from(value));
        }
        res.end();
      };
      await streamData();
    } else {
      const buffer = await videoRes.arrayBuffer();
      res.send(Buffer.from(buffer));
    }
  } catch (error: any) {
    console.error('Error downloading video:', error);
    res.status(500).json({ error: error.message || 'Failed to download video.' });
  }
});

// Vite Development / Production Setup
async function startServer() {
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
