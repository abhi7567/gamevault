const express = require('express');
const cors = require('cors');
const multer = require('multer');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const adminTokens = new Set();

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'apps.json');
const ADS_FILE = path.join(DATA_DIR, 'ads.json');
const NEWS_FILE = path.join(DATA_DIR, 'news.json');
const UPLOAD_DIR = path.join(__dirname, 'uploads');

const GRID_AD_CODE =
  '<script async fetchpriority="high" data-cfasync="false" src="https://bicea.org/21/af86d77c9f2e869238ff12333390ce89"></script>\n<div id="container-af86d77c9f2e869238ff12333390ce89"></div>';

const GATE_AD_CODE =
  "<script>\n  atOptions = {\n    'key' : '4b45bd6705ae0b640b6fcee28df50fa2',\n    'format' : 'iframe',\n    'height' : 250,\n    'width' : 300,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/4b45bd6705ae0b640b6fcee28df50fa2\"></script>";

const FOOTER_AD_CODE =
  "<script>\n  atOptions = {\n    'key' : '7e671df0b90ef829970be532f25a3727',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/7e671df0b90ef829970be532f25a3727\"></script>";

const DEFAULT_ADS = {
  enabled: true,
  countdownSeconds: 5,
  placements: {
    grid: true,
    downloadGate: true,
    footerBanner: true,
    cornerVideo: true,
  },
  codes: {
    gridHtml: GRID_AD_CODE,
    downloadGateHtml: GATE_AD_CODE,
    footerBannerHtml: FOOTER_AD_CODE,
    cornerVideoHtml: '',
  },
  sponsor: {
    title: 'Featured Offer',
    subtitle: 'Exclusive gaming deals & rewards.',
    cta: 'Open Offer',
    url: 'https://arwf.org/4/95dbf5fc5bd5d53c6dac27174a18cb59',
  },
};

function readAds() {
  if (!fs.existsSync(ADS_FILE)) {
    fs.writeFileSync(ADS_FILE, JSON.stringify(DEFAULT_ADS, null, 2));
    return DEFAULT_ADS;
  }
  try {
    return { ...DEFAULT_ADS, ...JSON.parse(fs.readFileSync(ADS_FILE, 'utf-8')) };
  } catch {
    return DEFAULT_ADS;
  }
}

function writeAds(config) {
  fs.writeFileSync(ADS_FILE, JSON.stringify(config, null, 2));
}

function readNews() {
  if (!fs.existsSync(NEWS_FILE)) {
    fs.writeFileSync(NEWS_FILE, '[]');
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(NEWS_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function writeNews(items) {
  fs.writeFileSync(NEWS_FILE, JSON.stringify(items, null, 2));
}

[DATA_DIR, UPLOAD_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const SEED_APPS = [
  {
    id: 'cyber-drift-x',
    title: 'Cyber Drift X',
    developer: 'Vortex Labs',
    type: 'game',
    category: 'Racing',
    platform: 'Android APK',
    version: 'v2.4.1',
    size: '148 MB',
    rating: 4.9,
    downloads: 18420,
    featured: true,
    accent: '#00f5d4',
    description:
      'High-octane neon street racing built for 120FPS mobile play. Customize drift rigs, race ghost lobbies, and tear through rain-slicked cyber highways.',
    tags: ['120FPS', 'Multiplayer', 'Arcade', 'Controller'],
    iconUrl: null,
    iconEmoji: '🏎️',
    buildUrl: null,
    buildName: 'cyber-drift-x-v2.4.1.apk',
    screenshots: [],
    createdAt: '2026-11-28T10:00:00.000Z',
  },
  {
    id: 'shadow-protocol',
    title: 'Shadow Protocol: Zero',
    developer: 'KuroByte Studio',
    type: 'game',
    category: 'Action RPG',
    platform: 'Windows EXE',
    version: 'v1.8.0',
    size: '620 MB',
    rating: 4.8,
    downloads: 12950,
    featured: true,
    accent: '#a855f7',
    description:
      'Tactical cyberpunk stealth-action with fluid parrying, cyberware skill trees, and procedural extraction missions.',
    tags: ['Stealth', 'Cyberpunk', 'Co-op', 'Singleplayer'],
    iconUrl: null,
    iconEmoji: '⚔️',
    buildUrl: null,
    buildName: 'shadow-protocol-setup.exe',
    screenshots: [],
    createdAt: '2026-11-26T15:30:00.000Z',
  },
  {
    id: 'pulse-audio-fx',
    title: 'Pulse Audio FX',
    developer: 'SonicGrid',
    type: 'app',
    category: 'Utilities',
    platform: 'Android APK',
    version: 'v3.1.0',
    size: '24 MB',
    rating: 4.7,
    downloads: 9410,
    featured: false,
    accent: '#38bdf8',
    description:
      'Spatial gaming equalizer & low-latency voice enhancer with liquid glass HUD overlay and per-game audio profiles.',
    tags: ['Audio', 'Low Latency', 'Overlay', 'Free'],
    iconUrl: null,
    iconEmoji: '🎧',
    buildUrl: null,
    buildName: 'pulse-audio-fx-v3.1.apk',
    screenshots: [],
    createdAt: '2026-11-25T12:00:00.000Z',
  },
  {
    id: 'aether-arena',
    title: 'Aether Strike Arena',
    developer: 'NovaCore Interactive',
    type: 'game',
    category: 'FPS / Arena',
    platform: 'Cross-Platform',
    version: 'v1.2.5',
    size: '310 MB',
    rating: 4.9,
    downloads: 24100,
    featured: true,
    accent: '#f43f5e',
    description:
      'Zero-gravity 5v5 arena shooter featuring grapple hooks, plasma rifles, and ranked seasonal tournaments.',
    tags: ['Competitive', '5v5', 'Esports', 'Ranked'],
    iconUrl: null,
    iconEmoji: '🎯',
    buildUrl: null,
    buildName: 'aether-strike-v1.2.5.zip',
    screenshots: [],
    createdAt: '2026-11-24T09:15:00.000Z',
  },
  {
    id: 'frame-boost-pro',
    title: 'FrameBoost HUD',
    developer: 'ApexTools',
    type: 'app',
    category: 'Performance',
    platform: 'Android APK',
    version: 'v4.0.2',
    size: '16 MB',
    rating: 4.6,
    downloads: 15800,
    featured: false,
    accent: '#22c55e',
    description:
      'Real-time FPS counter, thermal monitor, and RAM cleaner floating in a sleek translucent glass pill while you game.',
    tags: ['FPS Meter', 'Booster', 'No Root'],
    iconUrl: null,
    iconEmoji: '⚡',
    buildUrl: null,
    buildName: 'frameboost-hud-v4.0.2.apk',
    screenshots: [],
    createdAt: '2026-11-20T18:45:00.000Z',
  },
  {
    id: 'pixel-forge-studio',
    title: 'PixelForge Maker',
    developer: 'IndieCraft',
    type: 'app',
    category: 'Creator Tools',
    platform: 'Web / ZIP',
    version: 'v1.5.0',
    size: '42 MB',
    rating: 4.8,
    downloads: 7320,
    featured: false,
    accent: '#f59e0b',
    description:
      'Sprite animator, tilemap editor, and shader previewer designed for indie game devs shipping mobile and desktop titles.',
    tags: ['Pixel Art', 'Game Dev', 'Sprites'],
    iconUrl: null,
    iconEmoji: '🎨',
    buildUrl: null,
    buildName: 'pixelforge-maker.zip',
    screenshots: [],
    createdAt: '2026-11-18T11:20:00.000Z',
  },
];

function readApps() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(SEED_APPS, null, 2));
    return SEED_APPS;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return SEED_APPS;
  }
}

function writeApps(apps) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(apps, null, 2));
}

// Initialize seed data on startup
readApps();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500 MB max
});

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(UPLOAD_DIR));

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

function requireAdmin(req, res, next) {
  const token = getBearerToken(req);
  if (!token || !adminTokens.has(token)) {
    return res.status(401).json({ error: 'Admin access required' });
  }
  next();
}

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid passcode' });
  }
  const token = crypto.randomBytes(24).toString('hex');
  adminTokens.add(token);
  res.json({ token });
});

app.get('/api/admin/verify', (req, res) => {
  const token = getBearerToken(req);
  res.json({ isAdmin: Boolean(token && adminTokens.has(token)) });
});

app.post('/api/admin/logout', (req, res) => {
  const token = getBearerToken(req);
  if (token) adminTokens.delete(token);
  res.json({ ok: true });
});

app.get('/api/ads', (_req, res) => {
  res.json(readAds());
});

app.put('/api/ads', requireAdmin, (req, res) => {
  const current = readAds();
  const next = {
    ...current,
    ...req.body,
    placements: { ...current.placements, ...(req.body?.placements || {}) },
    codes: { ...current.codes, ...(req.body?.codes || {}) },
    sponsor: { ...current.sponsor, ...(req.body?.sponsor || {}) },
  };
  writeAds(next);
  res.json(next);
});

app.get('/api/apps', (req, res) => {
  let apps = readApps();
  const { q, type, platform } = req.query;

  if (type && type !== 'all') {
    apps = apps.filter((item) => item.type === type);
  }
  if (platform && platform !== 'all') {
    apps = apps.filter((item) => item.platform === platform);
  }
  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    apps = apps.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.developer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(query))
    );
  }

  res.json(apps);
});

app.post(
  '/api/apps',
  requireAdmin,
  upload.fields([
    { name: 'buildFile', maxCount: 1 },
    { name: 'iconFile', maxCount: 1 },
    { name: 'screenshots', maxCount: 4 },
  ]),
  (req, res) => {
    try {
      const {
        title,
        developer,
        type = 'game',
        category = 'Action',
        platform = 'Android APK',
        version = 'v1.0.0',
        description = '',
        tags = '',
        accent = '#00f5d4',
        iconEmoji = '🎮',
      } = req.body;

      if (!title || !title.trim()) {
        return res.status(400).json({ error: 'Title is required' });
      }

      const files = req.files || {};
      const buildFile = files.buildFile ? files.buildFile[0] : null;
      const iconFile = files.iconFile ? files.iconFile[0] : null;
      const screenshotFiles = files.screenshots || [];

      const apps = readApps();
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const newApp = {
        id: `${slug || 'app'}-${Date.now().toString(36)}`,
        title: title.trim(),
        developer: (developer || 'Independent Dev').trim(),
        type: type === 'app' ? 'app' : 'game',
        category: category.trim(),
        platform,
        version: version.trim() || 'v1.0.0',
        size: buildFile ? formatBytes(buildFile.size) : '12.5 MB',
        rating: 5.0,
        downloads: 0,
        featured: true,
        accent,
        description:
          description.trim() ||
          'Uploaded directly via Nexus Vault Creator Studio.',
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
          .slice(0, 5),
        iconUrl: iconFile ? `/uploads/${iconFile.filename}` : null,
        iconEmoji: iconEmoji || (type === 'app' ? '📱' : '🎮'),
        buildUrl: buildFile ? `/uploads/${buildFile.filename}` : null,
        buildName: buildFile ? buildFile.originalname : `${slug || 'build'}.apk`,
        screenshots: screenshotFiles.map((f) => `/uploads/${f.filename}`),
        createdAt: new Date().toISOString(),
      };

      apps.unshift(newApp);
      writeApps(apps);
      res.status(201).json(newApp);
    } catch (err) {
      console.error('Upload error:', err);
      res.status(500).json({ error: 'Upload failed' });
    }
  }
);

app.post('/api/apps/:id/download', (req, res) => {
  const apps = readApps();
  const idx = apps.findIndex((a) => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  apps[idx].downloads = (apps[idx].downloads || 0) + 1;
  writeApps(apps);
  res.json(apps[idx]);
});

app.delete('/api/apps/:id', requireAdmin, (req, res) => {
  const apps = readApps();
  const next = apps.filter((a) => a.id !== req.params.id);
  if (next.length === apps.length) {
    return res.status(404).json({ error: 'Not found' });
  }
  writeApps(next);
  res.json({ ok: true });
});

app.get('/api/news', (req, res) => {
  let news = readNews();
  const { q, category } = req.query;
  if (category && category !== 'All') {
    news = news.filter((n) => n.category === category);
  }
  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    news = news.filter(
      (n) =>
        n.title.toLowerCase().includes(query) ||
        n.summary.toLowerCase().includes(query) ||
        n.category.toLowerCase().includes(query)
    );
  }
  res.json(news);
});

app.post('/api/news', requireAdmin, upload.single('coverFile'), (req, res) => {
  const {
    title,
    category = 'Gaming',
    author = 'VAULT Editorial',
    readTime = '3 min read',
    summary = '',
    content = '',
    accent = '#38bdf8',
  } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const news = readNews();
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const article = {
    id: `${slug || 'news'}-${Date.now().toString(36)}`,
    title: title.trim(),
    category: category.trim(),
    author: author.trim(),
    readTime: readTime.trim(),
    accent,
    coverUrl: req.file ? `/uploads/${req.file.filename}` : null,
    summary: summary.trim() || content.trim().slice(0, 140),
    content: content.trim() || summary.trim(),
    createdAt: new Date().toISOString(),
  };

  news.unshift(article);
  writeNews(news);
  res.status(201).json(article);
});

app.delete('/api/news/:id', requireAdmin, (req, res) => {
  const news = readNews();
  const next = news.filter((n) => n.id !== req.params.id);
  if (next.length === news.length) {
    return res.status(404).json({ error: 'Not found' });
  }
  writeNews(next);
  res.json({ ok: true });
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const today = new Date().toISOString().split('T')[0];
  const urls = [
    `<url><loc>${baseUrl}/</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>`,
  ];

  res.type('application/xml');
  res.send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`
  );
});

const DIST_DIR = path.join(__dirname, 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Nexus Vault API listening on http://localhost:${PORT}`);
});
