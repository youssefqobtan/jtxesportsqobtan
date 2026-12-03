import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'jtx-store.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const DEFAULT_WHATSAPP_GROUP_URL =
  'https://chat.whatsapp.com/FxBrY3tv0DXFri63iQxyty?s=cl&p=a&iam=2';

interface StoredSettings {
  recruitmentOpen: boolean;
  closedMessageAr: string;
  closedMessageEn: string;
  whatsappGroupUrl: string;
  whatsappGroupEnabled: boolean;
  leaderContactUrl: string;
  leaderContactEnabled: boolean;
  coLeaderContactUrl: string;
  coLeaderContactEnabled: boolean;
  updatedAt: string;
}

interface StoredAdminAuth {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface StoredApplication {
  id: string;
  type: 'SOLO' | 'ROSTER';
  ign: string;
  age: number;
  deviceType: 'Android' | 'iPhone' | 'PC';
  fps: '60' | '90' | '120';
  deviceModel: string;
  position: 'IGL' | 'FRAGGER' | 'FREE MAN' | 'SUPPORTER';
  gameId: string;
  evaluationMethod: 'in_game_trial' | 'gameplay_video';
  contactNumber: string;
  notes: string;
  requirementsConfirmed: boolean;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

interface StoreData {
  settings: StoredSettings;
  adminAuth: StoredAdminAuth | null;
  applications: StoredApplication[];
}

function createDefaultSettings(): StoredSettings {
  return {
    recruitmentOpen: true,
    closedMessageAr: 'التقديم مغلق حاليًا، تابعنا لمعرفة موعد فتح التقديم القادم.',
    closedMessageEn: 'Recruitment is currently closed. Follow us for the next opening announcement.',
    whatsappGroupUrl: DEFAULT_WHATSAPP_GROUP_URL,
    whatsappGroupEnabled: true,
    leaderContactUrl: '',
    leaderContactEnabled: false,
    coLeaderContactUrl: '',
    coLeaderContactEnabled: false,
    updatedAt: new Date().toISOString(),
  };
}

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = {
      settings: createDefaultSettings(),
      adminAuth: null,
      applications: [],
    };
    writeStore(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      settings: { ...createDefaultSettings(), ...(parsed.settings || {}) },
      adminAuth: parsed.adminAuth || null,
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
    };
  } catch {
    const fallback: StoreData = {
      settings: createDefaultSettings(),
      adminAuth: null,
      applications: [],
    };
    writeStore(fallback);
    return fallback;
  }
}

function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function validateSafeUrl(raw: unknown, whatsappOnly = false): { valid: boolean; value: string; error?: string } {
  if (typeof raw !== 'string') {
    return { valid: false, value: '', error: 'URL must be a string.' };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true, value: '' };
  }
  if (trimmed.length > 500) {
    return { valid: false, value: '', error: 'URL exceeds 500 characters.' };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return { valid: false, value: '', error: 'Only HTTPS links are permitted.' };
    }
    const host = parsed.hostname.toLowerCase();
    if (whatsappOnly) {
      const allowedWhatsappHosts = ['chat.whatsapp.com', 'wa.me', 'api.whatsapp.com', 'whatsapp.com', 'www.whatsapp.com'];
      if (!allowedWhatsappHosts.includes(host)) {
        return {
          valid: false,
          value: '',
          error: 'Must be an official WhatsApp link (chat.whatsapp.com, wa.me, or api.whatsapp.com).',
        };
      }
    }
    return { valid: true, value: parsed.toString() };
  } catch {
    return { valid: false, value: '', error: 'Invalid URL format.' };
  }
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPassword(password: string, stored: StoredAdminAuth): boolean {
  const { hash } = hashPassword(password, stored.salt);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(stored.hash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function verifyEnvPasscode(candidate: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function signSessionToken(): string {
  const payload = {
    role: 'owner',
    owner: 'QOBTAN GAMING',
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (payload.role !== 'owner' || typeof payload.exp !== 'number') return false;
    return Date.now() < payload.exp;
  } catch {
    return false;
  }
}

function getBearerToken(req: express.Request): string | undefined {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return undefined;
  return authHeader.slice(7).trim();
}

function requireOwnerAuth(req: express.Request, res: express.Response, next: express.NextFunction): void {
  const token = getBearerToken(req);
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Unauthorized. Owner authentication required.' });
    return;
  }
  next();
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer() {
  ensureStore();
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Public configuration (no PII exposed)
  app.get('/api/public/config', (_req, res) => {
    const store = ensureStore();
    const { settings, applications } = store;
    const validGroup = validateSafeUrl(settings.whatsappGroupUrl, true);
    const validLeader = validateSafeUrl(settings.leaderContactUrl, false);
    const validCoLeader = validateSafeUrl(settings.coLeaderContactUrl, false);

    res.json({
      recruitmentOpen: settings.recruitmentOpen,
      closedMessageAr: settings.closedMessageAr,
      closedMessageEn: settings.closedMessageEn,
      whatsappGroupUrl: settings.whatsappGroupEnabled && validGroup.valid ? validGroup.value : '',
      whatsappGroupEnabled: Boolean(settings.whatsappGroupEnabled && validGroup.value),
      leaderContactUrl: settings.leaderContactEnabled && validLeader.valid ? validLeader.value : '',
      leaderContactEnabled: Boolean(settings.leaderContactEnabled && validLeader.value),
      coLeaderContactUrl: settings.coLeaderContactEnabled && validCoLeader.valid ? validCoLeader.value : '',
      coLeaderContactEnabled: Boolean(settings.coLeaderContactEnabled && validCoLeader.value),
      stats: {
        totalApplications: applications.length,
        acceptedCount: applications.filter((a) => a.status === 'accepted').length,
      },
      updatedAt: settings.updatedAt,
    });
  });

  // Public application submission
  app.post('/api/applications', (req, res) => {
    const store = ensureStore();
    if (!store.settings.recruitmentOpen) {
      res.status(403).json({
        error: store.settings.closedMessageAr || 'Recruitment is currently closed.',
        closedMessageAr: store.settings.closedMessageAr,
        closedMessageEn: store.settings.closedMessageEn,
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const ign = sanitizeText(body.ign, 60);
    const ageNum = Number(body.age);
    const deviceType = body.deviceType;
    const fps = body.fps;
    const deviceModel = sanitizeText(body.deviceModel, 80);
    const type = body.type;
    const position = body.position;
    const gameId = sanitizeText(body.gameId, 32);
    const evaluationMethod = body.evaluationMethod;
    const contactNumber = sanitizeText(body.contactNumber, 32);
    const notes = sanitizeText(body.notes, 600);
    const requirementsConfirmed = body.requirementsConfirmed === true;

    if (!requirementsConfirmed) {
      res.status(400).json({ error: 'All seven recruitment requirements must be confirmed.' });
      return;
    }
    if (ign.length < 2) {
      res.status(400).json({ error: 'In-game name (IGN) is required (min 2 characters).' });
      return;
    }
    if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 60) {
      res.status(400).json({ error: 'Applicant age must be 15 or older (15–60).' });
      return;
    }
    if (deviceType !== 'Android' && deviceType !== 'iPhone' && deviceType !== 'PC') {
      res.status(400).json({ error: 'Invalid device type.' });
      return;
    }
    if (fps !== '60' && fps !== '90' && fps !== '120') {
      res.status(400).json({ error: 'Invalid FPS selection.' });
      return;
    }
    if (deviceType === 'Android' && fps === '60') {
      res.status(400).json({ error: 'Android devices must support 90 or 120 FPS.' });
      return;
    }
    if (deviceModel.length < 2) {
      res.status(400).json({ error: 'Device model is required.' });
      return;
    }
    if (type !== 'SOLO' && type !== 'ROSTER') {
      res.status(400).json({ error: 'Application type must be SOLO or ROSTER.' });
      return;
    }
    if (
      position !== 'IGL' &&
      position !== 'FRAGGER' &&
      position !== 'FREE MAN' &&
      position !== 'SUPPORTER'
    ) {
      res.status(400).json({ error: 'Invalid tactical position.' });
      return;
    }
    if (evaluationMethod !== 'in_game_trial' && evaluationMethod !== 'gameplay_video') {
      res.status(400).json({ error: 'Invalid evaluation method.' });
      return;
    }

    const record: StoredApplication = {
      id: `JTX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      type,
      ign,
      age: ageNum,
      deviceType,
      fps,
      deviceModel,
      position,
      gameId,
      evaluationMethod,
      contactNumber,
      notes,
      requirementsConfirmed: true,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    store.applications.unshift(record);
    writeStore(store);

    res.status(201).json({
      ok: true,
      id: record.id,
      type: record.type,
      createdAt: record.createdAt,
    });
  });

  // Owner authentication status
  app.get('/api/admin/status', (req, res) => {
    const store = ensureStore();
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    const needsClaim = !envConfigured && store.adminAuth === null;
    const authenticated = verifySessionToken(getBearerToken(req));
    res.json({
      needsClaim,
      envConfigured,
      authenticated,
      owner: 'QOBTAN GAMING',
      coLeader: 'MARVEL',
    });
  });

  // First-run owner password claim (locked permanently once claimed or when ADMIN_PASSCODE is set)
  app.post('/api/admin/claim', (req, res) => {
    const store = ensureStore();
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    if (envConfigured || store.adminAuth !== null) {
      res.status(409).json({ error: 'Owner credentials are already configured.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Owner password must be between 8 and 128 characters.' });
      return;
    }
    const { salt, hash } = hashPassword(password);
    store.adminAuth = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };
    writeStore(store);

    const token = signSessionToken();
    res.status(201).json({ token, owner: 'QOBTAN GAMING' });
  });

  // Owner login
  app.post('/api/admin/login', (req, res) => {
    const store = ensureStore();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();

    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    if (envPasscode) {
      if (!verifyEnvPasscode(password, envPasscode)) {
        res.status(401).json({ error: 'Invalid owner passcode.' });
        return;
      }
      res.json({ token: signSessionToken(), owner: 'QOBTAN GAMING' });
      return;
    }

    if (!store.adminAuth) {
      res.status(409).json({ error: 'Owner password has not been claimed yet.' });
      return;
    }

    if (!verifyPassword(password, store.adminAuth)) {
      res.status(401).json({ error: 'Invalid owner password.' });
      return;
    }

    res.json({ token: signSessionToken(), owner: 'QOBTAN GAMING' });
  });

  // Protected Admin Settings Read
  app.get('/api/admin/settings', requireOwnerAuth, (_req, res) => {
    const store = ensureStore();
    res.json(store.settings);
  });

  // Protected Admin Settings Update
  app.put('/api/admin/settings', requireOwnerAuth, (req, res) => {
    const store = ensureStore();
    const body = (req.body || {}) as Record<string, unknown>;

    const recruitmentOpen =
      typeof body.recruitmentOpen === 'boolean' ? body.recruitmentOpen : store.settings.recruitmentOpen;
    const closedMessageAr =
      typeof body.closedMessageAr === 'string'
        ? sanitizeText(body.closedMessageAr, 300) || createDefaultSettings().closedMessageAr
        : store.settings.closedMessageAr;
    const closedMessageEn =
      typeof body.closedMessageEn === 'string'
        ? sanitizeText(body.closedMessageEn, 300) || createDefaultSettings().closedMessageEn
        : store.settings.closedMessageEn;

    const groupCheck =
      body.whatsappGroupUrl !== undefined
        ? validateSafeUrl(body.whatsappGroupUrl, true)
        : { valid: true, value: store.settings.whatsappGroupUrl };
    if (!groupCheck.valid) {
      res.status(400).json({ error: `WhatsApp Group URL: ${groupCheck.error}` });
      return;
    }

    const leaderCheck =
      body.leaderContactUrl !== undefined
        ? validateSafeUrl(body.leaderContactUrl, false)
        : { valid: true, value: store.settings.leaderContactUrl };
    if (!leaderCheck.valid) {
      res.status(400).json({ error: `Leader Contact URL: ${leaderCheck.error}` });
      return;
    }

    const coLeaderCheck =
      body.coLeaderContactUrl !== undefined
        ? validateSafeUrl(body.coLeaderContactUrl, false)
        : { valid: true, value: store.settings.coLeaderContactUrl };
    if (!coLeaderCheck.valid) {
      res.status(400).json({ error: `Co-Leader Contact URL: ${coLeaderCheck.error}` });
      return;
    }

    const whatsappGroupEnabled =
      typeof body.whatsappGroupEnabled === 'boolean'
        ? body.whatsappGroupEnabled
        : store.settings.whatsappGroupEnabled;
    const leaderContactEnabled =
      typeof body.leaderContactEnabled === 'boolean'
        ? body.leaderContactEnabled
        : store.settings.leaderContactEnabled;
    const coLeaderContactEnabled =
      typeof body.coLeaderContactEnabled === 'boolean'
        ? body.coLeaderContactEnabled
        : store.settings.coLeaderContactEnabled;

    store.settings = {
      recruitmentOpen,
      closedMessageAr,
      closedMessageEn,
      whatsappGroupUrl: groupCheck.value,
      whatsappGroupEnabled: groupCheck.value ? whatsappGroupEnabled : false,
      leaderContactUrl: leaderCheck.value,
      leaderContactEnabled: leaderCheck.value ? leaderContactEnabled : false,
      coLeaderContactUrl: coLeaderCheck.value,
      coLeaderContactEnabled: coLeaderCheck.value ? coLeaderContactEnabled : false,
      updatedAt: new Date().toISOString(),
    };

    writeStore(store);
    res.json(store.settings);
  });

  // Restore Default Settings
  app.post('/api/admin/settings/reset', requireOwnerAuth, (_req, res) => {
    const store = ensureStore();
    store.settings = createDefaultSettings();
    writeStore(store);
    res.json(store.settings);
  });

  // Protected Applications List
  app.get('/api/admin/applications', requireOwnerAuth, (_req, res) => {
    const store = ensureStore();
    res.json({ applications: store.applications });
  });

  // Protected Application Status Update
  app.patch('/api/admin/applications/:id', requireOwnerAuth, (req, res) => {
    const store = ensureStore();
    const id = req.params.id;
    const status = req.body?.status;
    if (status !== 'pending' && status !== 'accepted' && status !== 'rejected') {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const idx = store.applications.findIndex((a) => a.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Application not found.' });
      return;
    }
    store.applications[idx].status = status;
    writeStore(store);
    res.json({ application: store.applications[idx] });
  });

  // Protected Application Delete
  app.delete('/api/admin/applications/:id', requireOwnerAuth, (req, res) => {
    const store = ensureStore();
    const id = req.params.id;
    const prevLen = store.applications.length;
    store.applications = store.applications.filter((a) => a.id !== id);
    if (store.applications.length === prevLen) {
      res.status(404).json({ error: 'Application not found.' });
      return;
    }
    writeStore(store);
    res.json({ ok: true, id });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JTx ESPORTS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start JTx ESPORTS server:', err);
  process.exit(1);
});
