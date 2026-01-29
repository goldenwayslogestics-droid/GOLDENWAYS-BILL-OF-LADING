require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const { PrismaClient, AuditAction } = require('@prisma/client');

const prisma = new PrismaClient();

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: false }));
app.use(morgan('dev'));

const PORT = Number(process.env.PORT || 8080);
const JWT_SECRET = process.env.JWT_SECRET || 'change_me';
const BL_PREFIX = (process.env.BL_PREFIX || 'GWL').trim();

// ---------------------------
// Utils
// ---------------------------
function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
}

async function audit({ actorUserId, action, entityType, entityId, meta }) {
  try {
    await prisma.auditLog.create({
      data: {
        actorUserId: actorUserId || null,
        action,
        entityType,
        entityId,
        meta: meta || undefined
      }
    });
  } catch (e) {
    // Audit must never break the request
    console.warn('[audit] failed:', e?.message || e);
  }
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return res.status(401).json({ error: 'Missing token' });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.sub, email: payload.email, name: payload.name };
    return next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// ---------------------------
// Health
// ---------------------------
app.get('/api/health', (req, res) => {
  res.json({ ok: true, ts: new Date().toISOString() });
});

// ---------------------------
// Auth
// ---------------------------
app.post('/api/auth/login', async (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(1)
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' });

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user || !user.isActive) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  await audit({
    actorUserId: user.id,
    action: AuditAction.LOGIN,
    entityType: 'User',
    entityId: user.id,
    meta: { email: user.email }
  });

  const token = signToken(user);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.get('/api/auth/me', authRequired, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user || !user.isActive) return res.status(401).json({ error: 'Not authorized' });
  res.json({ id: user.id, name: user.name, email: user.email });
});

// ---------------------------
// BL helpers
// ---------------------------
function pad6(n) {
  const s = String(n);
  return s.length >= 6 ? s : '0'.repeat(6 - s.length) + s;
}

async function nextBlNumberTx(tx, year) {
  // Lock sequence row per-year
  const existing = await tx.bLSequence.findUnique({ where: { year } });
  let last = existing ? existing.lastNumber : 0;

  const next = last + 1;

  if (existing) {
    await tx.bLSequence.update({
      where: { year },
      data: { lastNumber: next }
    });
  } else {
    await tx.bLSequence.create({
      data: { year, lastNumber: next }
    });
  }

  const blNumber = `${BL_PREFIX}-${year}-${pad6(next)}`;
  return { blNumber, seq: next };
}

const blPayloadSchema = z.object({
  form: z.record(z.any()),
  containers: z.array(z.object({
    containerNo: z.string().optional().default(''),
    type: z.string().optional().default(''),
    sealNo: z.string().optional().default(''),
    packages: z.string().optional().default(''),
    grossWeight: z.string().optional().default(''),
    netWeight: z.string().optional().default(''),
    cbm: z.string().optional().default('')
  })).optional().default([]),
  settings: z.record(z.any()).optional().default({}),
  status: z.string().optional()
});

// ---------------------------
// BL endpoints
// ---------------------------
app.get('/api/bl', authRequired, async (req, res) => {
  const q = String(req.query.search || '').trim();
  const page = Math.max(1, Number(req.query.page || 1));
  const pageSize = Math.min(100, Math.max(10, Number(req.query.pageSize || 25)));

  const where = {
    isDeleted: false,
    ...(q ? {
      OR: [
        { blNumber: { contains: q, mode: 'insensitive' } }
      ]
    } : {})
  };

  const [total, items] = await Promise.all([
    prisma.bL.count({ where }),
    prisma.bL.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { containers: true }
    })
  ]);

  res.json({ page, pageSize, total, items });
});

app.get('/api/bl/by-number/:blNumber', authRequired, async (req, res) => {
  const blNumber = String(req.params.blNumber || '').trim();
  const bl = await prisma.bL.findUnique({
    where: { blNumber },
    include: { containers: true }
  });
  if (!bl || bl.isDeleted) return res.status(404).json({ error: 'Not found' });

  res.json({
    id: bl.id,
    blNo: bl.blNumber,
    status: bl.status,
    createdAt: bl.createdAt,
    updatedAt: bl.updatedAt,
    form: bl.form,
    settings: bl.settings,
    containers: bl.containers.map(c => ({
      containerNo: c.containerNo,
      type: c.type,
      sealNo: c.sealNo,
      packages: c.packages,
      grossWeight: c.grossWeight,
      netWeight: c.netWeight,
      cbm: c.cbm
    }))
  });
});

app.post('/api/bl', authRequired, async (req, res) => {
  const parsed = blPayloadSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' });

  const year = new Date().getFullYear();

  const result = await prisma.$transaction(async (tx) => {
    const { blNumber, seq } = await nextBlNumberTx(tx, year);

    const bl = await tx.bL.create({
      data: {
        blNumber,
        year,
        seq,
        form: parsed.data.form,
        settings: parsed.data.settings,
        status: parsed.data.status || 'saved',
        createdById: req.user.id,
        updatedById: req.user.id,
        containers: {
          create: (parsed.data.containers || []).map(r => ({
            containerNo: r.containerNo || '',
            type: r.type || '',
            sealNo: r.sealNo || '',
            packages: r.packages || '',
            grossWeight: r.grossWeight || '',
            netWeight: r.netWeight || '',
            cbm: r.cbm || ''
          }))
        }
      },
      include: { containers: true }
    });

    await audit({
      actorUserId: req.user.id,
      action: AuditAction.CREATE,
      entityType: 'BL',
      entityId: bl.id,
      meta: { blNumber: bl.blNumber }
    });

    return bl;
  });

  res.status(201).json({ id: result.id, blNo: result.blNumber });
});

app.patch('/api/bl/by-number/:blNumber', authRequired, async (req, res) => {
  const blNumber = String(req.params.blNumber || '').trim();
  const parsed = blPayloadSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' });

  const existing = await prisma.bL.findUnique({ where: { blNumber } });
  if (!existing || existing.isDeleted) return res.status(404).json({ error: 'Not found' });

  const updated = await prisma.$transaction(async (tx) => {
    // Replace containers atomically
    await tx.container.deleteMany({ where: { blId: existing.id } });

    const bl = await tx.bL.update({
      where: { id: existing.id },
      data: {
        form: parsed.data.form,
        settings: parsed.data.settings,
        status: parsed.data.status || existing.status || 'saved',
        updatedById: req.user.id,
        containers: {
          create: (parsed.data.containers || []).map(r => ({
            containerNo: r.containerNo || '',
            type: r.type || '',
            sealNo: r.sealNo || '',
            packages: r.packages || '',
            grossWeight: r.grossWeight || '',
            netWeight: r.netWeight || '',
            cbm: r.cbm || ''
          }))
        }
      }
    });

    await audit({
      actorUserId: req.user.id,
      action: AuditAction.UPDATE,
      entityType: 'BL',
      entityId: bl.id,
      meta: { blNumber: existing.blNumber }
    });

    return bl;
  });

  res.json({ ok: true, id: updated.id, blNo: existing.blNumber });
});

app.post('/api/bl/by-number/:blNumber/print', authRequired, async (req, res) => {
  const blNumber = String(req.params.blNumber || '').trim();
  const existing = await prisma.bL.findUnique({ where: { blNumber } });
  if (!existing || existing.isDeleted) return res.status(404).json({ error: 'Not found' });

  await prisma.bL.update({
    where: { id: existing.id },
    data: { status: 'printed', updatedById: req.user.id }
  });

  await audit({
    actorUserId: req.user.id,
    action: AuditAction.PRINT,
    entityType: 'BL',
    entityId: existing.id,
    meta: { blNumber: existing.blNumber }
  });

  res.json({ ok: true });
});

app.delete('/api/bl/by-number/:blNumber', authRequired, async (req, res) => {
  const blNumber = String(req.params.blNumber || '').trim();
  const existing = await prisma.bL.findUnique({ where: { blNumber } });
  if (!existing || existing.isDeleted) return res.status(404).json({ error: 'Not found' });

  await prisma.bL.update({
    where: { id: existing.id },
    data: { isDeleted: true, deletedAt: new Date(), updatedById: req.user.id }
  });

  await audit({
    actorUserId: req.user.id,
    action: AuditAction.DELETE,
    entityType: 'BL',
    entityId: existing.id,
    meta: { blNumber: existing.blNumber }
  });

  res.json({ ok: true });
});

// ---------------------------
// Startup
// ---------------------------
app.listen(PORT, () => {
  console.log(`[api] listening on http://0.0.0.0:${PORT}`);
});
