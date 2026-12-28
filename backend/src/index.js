import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { pool, initDb } from './db.js';
import { seedToursIfEmpty, defaultSettings } from './seed.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 4000);
const JWT_SECRET = process.env.JWT_SECRET || 'dennel_travel_dev_secret_change_me';
const ENV_ADMIN_PIN = process.env.ADMIN_PIN || '123456';
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.resolve(process.cwd(), 'uploads');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
    const safeName = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
    cb(null, safeName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/api/uploads', express.static(UPLOAD_DIR));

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
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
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

async function getIntegrations() {
  const { rows } = await pool.query(`SELECT value FROM site_settings WHERE key = 'integrations'`);
  return rows.length > 0 ? rows[0].value : {};
}

async function sendWhatsAppNotification(phone, text) {
  try {
    const cfg = await getIntegrations();
    if (!cfg.evolutionApiUrl || !cfg.evolutionInstance || !cfg.evolutionApiKey || !phone) return;
    const cleanPhone = String(phone).replace(/\D/g, '');
    await fetch(`${cfg.evolutionApiUrl.replace(/\/$/, '')}/message/sendText/${cfg.evolutionInstance}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: cfg.evolutionApiKey },
      body: JSON.stringify({ number: cleanPhone, text }),
    });
  } catch (err) {
    console.error('WhatsApp notification error:', err.message);
  }
}

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

app.get('/api/sitemap.xml', async (_req, res) => {
  try {
    const base = 'https://denneltravelandtour.com';
    const today = new Date().toISOString().split('T')[0];
    const [toursRes, postsRes] = await Promise.all([
      pool.query('SELECT id, updated_at FROM tours ORDER BY id ASC'),
      pool.query('SELECT slug, updated_at FROM posts WHERE published = true ORDER BY created_at DESC'),
    ]);

    const urls = [
      { loc: `${base}/`, lastmod: today, changefreq: 'weekly', priority: '1.0' },
      { loc: `${base}/tours`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
      { loc: `${base}/blog`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
      ...toursRes.rows.map((t) => ({
        loc: `${base}/tours/${encodeURIComponent(t.id)}`,
        lastmod: t.updated_at ? new Date(t.updated_at).toISOString().split('T')[0] : today,
        changefreq: 'weekly',
        priority: '0.8',
      })),
      ...postsRes.rows.map((p) => ({
        loc: `${base}/blog/${encodeURIComponent(p.slug)}`,
        lastmod: p.updated_at ? new Date(p.updated_at).toISOString().split('T')[0] : today,
        changefreq: 'monthly',
        priority: '0.7',
      })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>`;

    res.set('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    res.status(500).send('Failed to generate sitemap');
  }
});

// Image Upload Endpoint
app.post('/api/upload', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }
  res.status(201).json({ url: `/api/uploads/${req.file.filename}`, filename: req.file.filename });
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
  } catch {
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
  } catch {
    res.status(500).json({ error: 'Failed to update PIN' });
  }
});

// Public site settings (excludes admin_pin and secret integrations)
app.get('/api/settings', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT key, value FROM site_settings WHERE key NOT IN ('admin_pin', 'integrations')`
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
    const allowedKeys = ['hero', 'about', 'services', 'team', 'contact', 'currencies', 'payments', 'seo'];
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
      `SELECT key, value FROM site_settings WHERE key NOT IN ('admin_pin', 'integrations')`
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

app.get('/api/integrations', requireAdmin, async (_req, res) => {
  try {
    const cfg = await getIntegrations();
    res.json({
      paystackSecretKey: cfg.paystackSecretKey || '',
      evolutionApiUrl: cfg.evolutionApiUrl || '',
      evolutionInstance: cfg.evolutionInstance || '',
      evolutionApiKey: cfg.evolutionApiKey || '',
    });
  } catch {
    res.status(500).json({ error: 'Failed to load integrations' });
  }
});

app.put('/api/integrations', requireAdmin, async (req, res) => {
  try {
    const body = req.body || {};
    await pool.query(
      `INSERT INTO site_settings (key, value, updated_at)
       VALUES ('integrations', $1::jsonb, NOW())
       ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = NOW()`,
      [JSON.stringify(body)]
    );
    res.json({ message: 'Integrations updated' });
  } catch {
    res.status(500).json({ error: 'Failed to update integrations' });
  }
});

// TOURS
app.get('/api/tours', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM tours ORDER BY created_at ASC, id ASC');
    res.json(rows.map(mapTourRow));
  } catch (err) {
    console.error('GET /api/tours error:', err);
    res.status(500).json({ error: 'Failed to load tours' });
  }
});

app.get('/api/tours/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM tours WHERE id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Tour not found' });
    res.json(mapTourRow(rows[0]));
  } catch {
    res.status(500).json({ error: 'Failed to load tour' });
  }
});

app.post('/api/tours', requireAdmin, async (req, res) => {
  try {
    const t = req.body || {};
    const id = t.id ? String(t.id) : Date.now().toString();
    const { rows } = await pool.query(
      `INSERT INTO tours (
        id, name, regions, duration, solo_price, group_price,
        inclusions, description, category, image, gallery, date, currency, itinerary, highlights
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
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
        JSON.stringify(t.gallery || []),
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
        gallery = COALESCE($11, gallery),
        date = $12,
        currency = $13,
        itinerary = $14,
        highlights = $15,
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
        t.gallery ? JSON.stringify(t.gallery) : null,
        t.date ?? null,
        t.currency ?? null,
        t.itinerary ? JSON.stringify(t.itinerary) : null,
        t.highlights ? JSON.stringify(t.highlights) : null,
      ]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Tour not found' });
    res.json(mapTourRow(rows[0]));
  } catch (err) {
    console.error('PUT /api/tours/:id error:', err);
    res.status(500).json({ error: 'Failed to update tour' });
  }
});

app.delete('/api/tours/:id', requireAdmin, async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM tours WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Tour not found' });
    res.status(204).send();
  } catch {
    res.status(500).json({ error: 'Failed to delete tour' });
  }
});

// BOOKINGS & PAYSTACK VERIFICATION
app.post('/api/bookings', async (req, res) => {
  try {
    const b = req.body || {};
    if (!b.tourName || !b.customerName || !b.customerEmail || !b.customerPhone) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }
    const reference = b.reference || `DEN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const { rows } = await pool.query(
      `INSERT INTO bookings (
        reference, tour_id, tour_name, customer_name, customer_email, customer_phone,
        travel_date, guests, booking_type, currency, amount, payment_method, payment_status, booking_status, notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
      RETURNING *`,
      [
        reference,
        b.tourId || null,
        b.tourName,
        b.customerName,
        b.customerEmail,
        b.customerPhone,
        b.travelDate || null,
        Number(b.guests || 1),
        b.bookingType || 'solo',
        b.currency || 'USD',
        Number(b.amount || 0),
        b.paymentMethod || 'pay_later',
        b.paymentStatus || 'pending',
        'pending',
        b.notes || null,
      ]
    );

    sendWhatsAppNotification(
      b.customerPhone,
      `Hello ${b.customerName}, thank you for booking "${b.tourName}" with Denel Travel & Tour! Ref: ${reference}. We will confirm your itinerary shortly.`
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('POST /api/bookings error:', err);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

app.post('/api/bookings/verify-paystack', async (req, res) => {
  try {
    const { reference } = req.body || {};
    if (!reference) return res.status(400).json({ error: 'Reference is required' });
    const cfg = await getIntegrations();
    const secret = cfg.paystackSecretKey || process.env.PAYSTACK_SECRET_KEY;
    if (!secret) return res.status(400).json({ error: 'Paystack secret key not configured' });

    const verifyRes = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${secret}` },
    });
    const data = await verifyRes.json();
    if (!data.status || data.data?.status !== 'success') {
      return res.status(400).json({ error: 'Payment verification failed' });
    }

    const { rows } = await pool.query(
      `UPDATE bookings SET payment_status = 'paid', booking_status = 'confirmed' WHERE reference = $1 RETURNING *`,
      [reference]
    );
    res.json({ verified: true, booking: rows[0] || null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bookings', requireAdmin, async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM bookings ORDER BY created_at DESC');
    res.json(rows);
  } catch {
    res.status(500).json({ error: 'Failed to load bookings' });
  }
});

app.patch('/api/bookings/:id', requireAdmin, async (req, res) => {
  try {
    const { booking_status, payment_status, notes } = req.body || {};
    const { rows } = await pool.query(
      `UPDATE bookings SET
        booking_status = COALESCE($2, booking_status),
        payment_status = COALESCE($3, payment_status),
        notes = COALESCE($4, notes)
       WHERE id = $1 RETURNING *`,
      [req.params.id, booking_status ?? null, payment_status ?? null, notes ?? null]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Booking not found' });
    const bk = rows[0];
    if (booking_status === 'confirmed') {
      sendWhatsAppNotification(
        bk.customer_phone,
        `Great news ${bk.customer_name}! Your Denel Travel booking (${bk.reference}) for "${bk.tour_name}" is CONFIRMED.`
      );
    }
    res.json(bk);
  } catch {
    res.status(500).json({ error: 'Failed to update booking' });
  }
});

app.delete('/api/bookings/:id', requireAdmin, async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM bookings WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Booking not found' });
    res.status(204).send();
  } catch {
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

// INQUIRIES
app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, email, phone, message, tourName } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    const { rows } = await pool.query(
      `INSERT INTO inquiries (name, email, phone, message, tour_name, status)
       VALUES ($1, $2, $3, $4, $5, 'pending') RETURNING *`,
      [name, email, phone || null, message, tourName || null]
    );
    res.status(201).json(rows[0]);
  } catch {
    res.status(500).json({ error: 'Failed to save inquiry' });
  }
});

app.get('/api/inquiries', requireAdmin, async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC');
    res.json(rows);
  } catch {
    res.status(500).json({ error: 'Failed to load inquiries' });
  }
});

app.patch('/api/inquiries/:id', requireAdmin, async (req, res) => {
  try {
    const { status, notes } = req.body || {};
    const { rows } = await pool.query(
      `UPDATE inquiries SET status = COALESCE($2, status), notes = COALESCE($3, notes)
       WHERE id = $1 RETURNING *`,
      [req.params.id, status ?? null, notes ?? null]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Inquiry not found' });
    res.json(rows[0]);
  } catch {
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
});

app.delete('/api/inquiries/:id', requireAdmin, async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM inquiries WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Inquiry not found' });
    res.status(204).send();
  } catch {
    res.status(500).json({ error: 'Failed to delete inquiry' });
  }
});

// REVIEWS
app.get('/api/reviews', async (req, res) => {
  try {
    const { tourId, all } = req.query;
    if (all === 'true') {
      // Admin check if requesting unapproved
      return requireAdmin(req, res, async () => {
        const { rows } = await pool.query('SELECT * FROM reviews ORDER BY created_at DESC');
        res.json(rows);
      });
    }
    const q = tourId
      ? 'SELECT * FROM reviews WHERE approved = true AND (tour_id = $1 OR tour_id IS NULL) ORDER BY created_at DESC'
      : 'SELECT * FROM reviews WHERE approved = true ORDER BY created_at DESC';
    const { rows } = await pool.query(q, tourId ? [tourId] : []);
    res.json(rows);
  } catch {
    res.status(500).json({ error: 'Failed to load reviews' });
  }
});

app.post('/api/reviews', async (req, res) => {
  try {
    const { tourId, tourName, customerName, rating, comment } = req.body || {};
    if (!customerName || !comment) {
      return res.status(400).json({ error: 'Name and comment are required' });
    }
    const { rows } = await pool.query(
      `INSERT INTO reviews (tour_id, tour_name, customer_name, rating, comment, approved)
       VALUES ($1,$2,$3,$4,$5,false) RETURNING *`,
      [tourId || null, tourName || null, customerName, Math.min(5, Math.max(1, Number(rating || 5))), comment]
    );
    res.status(201).json(rows[0]);
  } catch {
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

app.patch('/api/reviews/:id', requireAdmin, async (req, res) => {
  try {
    const { approved } = req.body || {};
    const { rows } = await pool.query(
      'UPDATE reviews SET approved = COALESCE($2, approved) WHERE id = $1 RETURNING *',
      [req.params.id, approved ?? null]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Review not found' });
    res.json(rows[0]);
  } catch {
    res.status(500).json({ error: 'Failed to update review' });
  }
});

app.delete('/api/reviews/:id', requireAdmin, async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM reviews WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Review not found' });
    res.status(204).send();
  } catch {
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

// BLOG POSTS / TRAVEL GUIDES
app.get('/api/posts', async (req, res) => {
  try {
    if (req.query.all === 'true') {
      return requireAdmin(req, res, async () => {
        const { rows } = await pool.query('SELECT * FROM posts ORDER BY created_at DESC');
        res.json(rows);
      });
    }
    const { rows } = await pool.query('SELECT * FROM posts WHERE published = true ORDER BY created_at DESC');
    res.json(rows);
  } catch {
    res.status(500).json({ error: 'Failed to load posts' });
  }
});

app.get('/api/posts/:slug', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM posts WHERE slug = $1', [req.params.slug]);
    if (rows.length === 0) return res.status(404).json({ error: 'Article not found' });
    res.json(rows[0]);
  } catch {
    res.status(500).json({ error: 'Failed to load article' });
  }
});

app.post('/api/posts', requireAdmin, async (req, res) => {
  try {
    const p = req.body || {};
    const slug = (p.slug || p.title || 'post')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
    const { rows } = await pool.query(
      `INSERT INTO posts (title, slug, excerpt, content, cover_image, category, published)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [p.title, p.slug || slug, p.excerpt || '', p.content || '', p.cover_image || '', p.category || 'Travel Guide', p.published ?? true]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/posts/:id', requireAdmin, async (req, res) => {
  try {
    const p = req.body || {};
    const { rows } = await pool.query(
      `UPDATE posts SET
        title = COALESCE($2, title),
        excerpt = COALESCE($3, excerpt),
        content = COALESCE($4, content),
        cover_image = COALESCE($5, cover_image),
        category = COALESCE($6, category),
        published = COALESCE($7, published),
        updated_at = NOW()
       WHERE id = $1 RETURNING *`,
      [req.params.id, p.title ?? null, p.excerpt ?? null, p.content ?? null, p.cover_image ?? null, p.category ?? null, p.published ?? null]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Post not found' });
    res.json(rows[0]);
  } catch {
    res.status(500).json({ error: 'Failed to update post' });
  }
});

app.delete('/api/posts/:id', requireAdmin, async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM posts WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Post not found' });
    res.status(204).send();
  } catch {
    res.status(500).json({ error: 'Failed to delete post' });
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
