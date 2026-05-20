import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateWidget } from './generate-widget.js';

// Load .env file with override to ensure local .env takes precedence
dotenv.config({ override: true });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/generate-widget', async (req, res) => {
  try {
    const { prompt, config, model } = req.body;

    if (!prompt || !config || !model) {
      return res.status(400).json({
        error: 'Missing required fields: prompt, config, and model are required',
      });
    }

    if (model !== 'claude' && model !== 'codex') {
      return res.status(400).json({
        error: 'Invalid model. Must be either "claude" or "codex"',
      });
    }

    const result = await generateWidget({ prompt, config, model });

    res.json(result);
  } catch (error: any) {
    console.error('Error generating widget:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate widget',
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Widget builder backend running on port ${PORT}`);
});
