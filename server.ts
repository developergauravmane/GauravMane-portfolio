import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface EnquiryPayload {
  name?: unknown;
  email?: unknown;
  service?: unknown;
  details?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/enquiry', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as EnquiryPayload;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    if (!name || name.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter a valid name.' });
      return;
    }
    if (!email || email.length > 180 || !EMAIL_RE.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (!service || service.length > 140) {
      res.status(400).json({ ok: false, error: 'Please select or specify a service.' });
      return;
    }
    if (!details || details.length > 4000) {
      res.status(400).json({ ok: false, error: 'Please share project details (max 4000 characters).' });
      return;
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Direct email backend is ready but RESEND_API_KEY is not configured yet. Use WhatsApp, Email Client, or Copy Message below to send immediately.',
      });
      return;
    }

    const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || 'developergauravmane@gmail.com';
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Enquiry <onboarding@resend.dev>';

    const plainText = [
      'New portfolio project enquiry',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      '',
      'Details:',
      details,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        <h2 style="margin: 0 0 12px;">New Project Enquiry</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin: 4px 0;"><strong>Service:</strong> ${escapeHtml(service)}</p>
        <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e5e7eb;" />
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(details)}</p>
      </div>
    `;

    try {
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Project Enquiry: ${service} — ${name}`,
          text: plainText,
          html: htmlBody,
        }),
      });

      if (!upstream.ok) {
        const errBody = await upstream.text().catch(() => '');
        console.error('Resend API error:', upstream.status, errBody.slice(0, 300));
        res.status(502).json({
          ok: false,
          configured: true,
          error: 'Could not deliver email right now. Please use WhatsApp or your email app below.',
        });
        return;
      }

      res.status(200).json({ ok: true, sent: true });
    } catch (err) {
      console.error('Enquiry send failed:', err);
      res.status(502).json({
        ok: false,
        configured: true,
        error: 'Network error sending email. Please use WhatsApp or your email app below.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
