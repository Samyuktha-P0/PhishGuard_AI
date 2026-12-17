import cors from 'cors';
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import scanRoutes from './routes/scanRoutes.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: false,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'phishguard-ai-backend' });
});

app.use('/api/auth', authRoutes);
app.use('/api/scans', scanRoutes);

app.use((err, _req, res, _next) => {
  console.error('Unhandled backend error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`PhishGuard AI backend running on http://localhost:${PORT}`);
});
