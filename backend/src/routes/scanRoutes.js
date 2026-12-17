import { Router } from 'express';
import db from '../config/db.js';
import { requireAuth } from '../middleware/auth.js';
import { analyzeUrlDemo, validateUrl } from '../utils/urlAnalyzer.js';

const router = Router();

router.use(requireAuth);

function formatScanRow(row) {
  return {
    id: row.id,
    userId: row.user_id,
    isDemo: true,
    scannedUrl: row.url,
    hostname: row.hostname,
    protocol: row.protocol,
    status: row.status,
    statusLabel:
      row.status === 'phishing' ? 'Potential Phishing Website' : 'Legitimate Website',
    confidence: row.confidence,
    demoRiskScore: row.risk_score,
    urlLength: row.url.length,
    summary: row.summary,
    checks: JSON.parse(row.checks_json),
    createdAt: row.created_at,
    analyzedAt: new Date(row.created_at).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };
}

function getUserDatasetStats(userId) {
  const row = db
    .prepare(
      `SELECT
         COUNT(*) AS totalScans,
         COALESCE(SUM(CASE WHEN status = 'legitimate' THEN 1 ELSE 0 END), 0) AS legitimateCount,
         COALESCE(SUM(CASE WHEN status = 'phishing' THEN 1 ELSE 0 END), 0) AS phishingCount
       FROM user_scans
       WHERE user_id = ?`
    )
    .get(userId);

  return {
    totalScans: row.totalScans || 0,
    legitimateCount: row.legitimateCount || 0,
    phishingCount: row.phishingCount || 0,
  };
}

router.get('/', (req, res) => {
  const rows = db
    .prepare('SELECT * FROM user_scans WHERE user_id = ? ORDER BY id DESC')
    .all(req.user.id);

  return res.json({
    stats: getUserDatasetStats(req.user.id),
    scans: rows.map(formatScanRow),
  });
});

router.post('/', (req, res) => {
  const { url } = req.body || {};
  const validation = validateUrl(url);

  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  const analysis = analyzeUrlDemo(validation.parsedUrl);
  const createdAt = new Date().toISOString();

  const result = db
    .prepare(
      `INSERT INTO user_scans
       (user_id, url, hostname, protocol, status, confidence, risk_score, summary, checks_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      req.user.id,
      analysis.scannedUrl,
      analysis.hostname,
      analysis.protocol,
      analysis.status,
      analysis.confidence,
      analysis.demoRiskScore,
      analysis.summary,
      JSON.stringify(analysis.checks),
      createdAt
    );

  const inserted = db
    .prepare('SELECT * FROM user_scans WHERE id = ? AND user_id = ?')
    .get(result.lastInsertRowid, req.user.id);

  return res.status(201).json({
    scan: formatScanRow(inserted),
    stats: getUserDatasetStats(req.user.id),
  });
});

router.delete('/:id', (req, res) => {
  const scanId = Number(req.params.id);
  if (!Number.isInteger(scanId)) {
    return res.status(400).json({ error: 'Invalid scan ID.' });
  }

  const info = db
    .prepare('DELETE FROM user_scans WHERE id = ? AND user_id = ?')
    .run(scanId, req.user.id);

  if (info.changes === 0) {
    return res.status(404).json({ error: 'Scan record not found in your dataset.' });
  }

  return res.json({
    deletedId: scanId,
    stats: getUserDatasetStats(req.user.id),
  });
});

router.delete('/', (req, res) => {
  db.prepare('DELETE FROM user_scans WHERE user_id = ?').run(req.user.id);
  return res.json({
    cleared: true,
    stats: getUserDatasetStats(req.user.id),
  });
});

export default router;
