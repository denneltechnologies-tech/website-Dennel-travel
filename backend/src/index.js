import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { pool, initDb } from './db.js';
import { seedToursIfEmpty, defaultSettings } from './seed.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 4000);
const JWT_SECRET = process.env.JWT_SECRET || 'dennel_travel_dev_secret_change_me';
const ENV_ADMIN_PIN = process.env.ADMIN_PIN || '123456';

app.use(cors());
app.use(express.json({ limit: '5mb' }));

function mapTourRow(row) {
  return {
    id: row.id,
    name: row.name,
    regions: Array.isArray(row.regions) ? row.regions : [],
    duration: row.duration,
    soloPrice: Number(row.solo_price),
    groupPrice: Number(row.group_price),
    inclusions: Array.isArray(row.inclusions) ? row.inclusions : [],
    description: row.description,
    category: row.category,
    image: row.image,
    ...(row.date ? { date: row.date } : {}),
    ...(row.currency ? { currency: row.currency } : {}),
    ...(row.itinerary ? { itinerary: row.itinerary } : {}),
    ...(row.highlights ? { highlights: row.highlights } : {}),
  };
}

function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (payload?.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    req.admin = payload;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

async function getCurrentAdminPin() {
  const { rows } = await pool.query(`SELECT value FROM site_settings WHERE key = 'admin_pin'`);
  if (rows.length > 0 && rows[0].value?.pin) {
    return String(rows[0].value.pin);
  }
  return String(ENV_ADMIN_PIN);
}

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { pin } = req.body || {};
    const currentPin = await getCurrentAdminPin();
    if (!pin || String(pin) !== currentPin) {
      return res.status(401).json({ error: 'Incorrect PIN' });
    }
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '12h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.post('/api/auth/change-pin', requireAdmin, async (req, res) => {
  try {
    const { currentPin, newPin } = req.body || {};
    const activePin = await getCurrentAdminPin();
    if (!currentPin || String(currentPin) !== activePin) {
      return res.status(401).json({ error: 'Current PIN is incorrect' });
    }
    if (!newPin || String(newPin).trim().length < 4) {
      return res.status(400).json({ error: 'New PIN must be at least 4 characters' });
    }
    await pool.query(
      `INSERT INTO site_settings (key, value, updated_at)
       VALUES ('admin_pin', $1::jsonb, NOW())
       ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = NOW()`,
      [JSON.stringify({ pin: String(newPin).trim() })]
    );
    res.json({ message: 'Admin PIN updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update PIN' });
  }
});

// Public site settings (excludes admin_pin)
app.get('/api/settings', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT key, value FROM site_settings WHERE key <> 'admin_pin'`
    );
    const result = { ...defaultSettings };
    for (const row of rows) {
      result[row.key] = row.value;
    }
    res.json(result);
  } catch (err) {
    console.error('GET /api/settings error:', err);
    res.status(500).json({ error: 'Failed to load site settings' });
  }
});

app.put('/api/settings', requireAdmin, async (req, res) => {
  try {
    const updates = req.body || {};
    const allowedKeys = ['hero', 'about', 'services', 'team', 'contact'];
    for (const key of allowedKeys) {
      if (updates[key] !== undefined) {
        await pool.query(
          `INSERT INTO site_settings (key, value, updated_at)
           VALUES ($1, $2::jsonb, NOW())
           ON CONFLICT (key) DO UPDATE SET value = $2::jsonb, updated_at = NOW()`,
          [key, JSON.stringify(updates[key])]
        );
      }
    }
    const { rows } = await pool.query(
      `SELECT key, value FROM site_settings WHERE key <> 'admin_pin'`
    );
    const result = { ...defaultSettings };
    for (const row of rows) {
      result[row.key] = row.value;
    }
    res.json(result);
  } catch (err) {
    console.error('PUT /api/settings error:', err);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

app.get('/api/tours', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM tours ORDER BY created_at ASC, id ASC');
    res.json(rows.map(mapTourRow));
  } catch (err) {
    console.error('GET /api/tours error:', err);
    res.status(500).json({ error: 'Failed to load tours' });
  }
});

app.post('/api/tours', requireAdmin, async (req, res) => {
  try {
    const t = req.body || {};
    const id = t.id ? String(t.id) : Date.now().toString();
    const { rows } = await pool.query(
      `INSERT INTO tours (
        id, name, regions, duration, solo_price, group_price,
        inclusions, description, category, image, date, currency, itinerary, highlights
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
      RETURNING *`,
      [
        id,
        t.name || '',
        JSON.stringify(t.regions || []),
        t.duration || '',
        Number(t.soloPrice || 0),
        Number(t.groupPrice || 0),
        JSON.stringify(t.inclusions || []),
        t.description || '',
        t.category || 'heritage',
        t.image || '',
        t.date || null,
        t.currency || null,
        t.itinerary ? JSON.stringify(t.itinerary) : null,
        t.highlights ? JSON.stringify(t.highlights) : null,
      ]
    );
    res.status(201).json(mapTourRow(rows[0]));
  } catch (err) {
    console.error('POST /api/tours error:', err);
    res.status(500).json({ error: 'Failed to create tour' });
  }
});

app.put('/api/tours/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const t = req.body || {};
    const { rows } = await pool.query(
      `UPDATE tours SET
        name = COALESCE($2, name),
        regions = COALESCE($3, regions),
        duration = COALESCE($4, duration),
        solo_price = COALESCE($5, solo_price),
        group_price = COALESCE($6, group_price),
        inclusions = COALESCE($7, inclusions),
        description = COALESCE($8, description),
        category = COALESCE($9, category),
        image = COALESCE($10, image),
        date = $11,
        currency = $12,
        itinerary = $13,
        highlights = $14,
        updated_at = NOW()
      WHERE id = $1
      RETURNING *`,
      [
        id,
        t.name ?? null,
        t.regions ? JSON.stringify(t.regions) : null,
        t.duration ?? null,
        t.soloPrice !== undefined ? Number(t.soloPrice) : null,
        t.groupPrice !== undefined ? Number(t.groupPrice) : null,
        t.inclusions ? JSON.stringify(t.inclusions) : null,
        t.description ?? null,
        t.category ?? null,
        t.image ?? null,
        t.date ?? null,
        t.currency ?? null,
        t.itinerary ? JSON.stringify(t.itinerary) : null,
        t.highlights ? JSON.stringify(t.highlights) : null,
      ]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Tour not found' });
    }
    res.json(mapTourRow(rows[0]));
  } catch (err) {
    console.error('PUT /api/tours/:id error:', err);
    res.status(500).json({ error: 'Failed to update tour' });
  }
});

app.delete('/api/tours/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM tours WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Tour not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error('DELETE /api/tours/:id error:', err);
    res.status(500).json({ error: 'Failed to delete tour' });
  }
});

app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, email, phone, message, tourName } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    const { rows } = await pool.query(
      `INSERT INTO inquiries (name, email, phone, message, tour_name, status)
       VALUES ($1, $2, $3, $4, $5, 'pending')
       RETURNING *`,
      [name, email, phone || null, message, tourName || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('POST /api/inquiries error:', err);
    res.status(500).json({ error: 'Failed to save inquiry' });
  }
});

app.get('/api/inquiries', requireAdmin, async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('GET /api/inquiries error:', err);
    res.status(500).json({ error: 'Failed to load inquiries' });
  }
});

app.patch('/api/inquiries/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body || {};
    const { rows } = await pool.query(
      `UPDATE inquiries
       SET status = COALESCE($2, status),
           notes = COALESCE($3, notes)
       WHERE id = $1
       RETURNING *`,
      [id, status ?? null, notes ?? null]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
});

app.delete('/api/inquiries/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM inquiries WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete inquiry' });
  }
});

async function start() {
  try {
    await initDb();
    await seedToursIfEmpty();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Dennel Travel API listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
