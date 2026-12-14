import nodemailer from 'nodemailer';

const OWNER_EMAIL = 'harshbhadoria6@gmail.com';
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 6;
const ipRequestLog = new Map<string, number[]>();

const INJECTION_PATTERNS: RegExp[] = [
  /<\s*script\b/i,
  /<\s*iframe\b/i,
  /<\s*object\b/i,
  /<\s*embed\b/i,
  /javascript\s*:/i,
  /vbscript\s*:/i,
  /data\s*:\s*text\/html/i,
  /\bon(?:error|load|click|mouseover|focus|submit)\s*=/i,
  /\$\s*(?:gt|gte|lt|lte|ne|in|nin|where|regex)\b/i,
  /\b(?:union\s+select|drop\s+table|insert\s+into|delete\s+from)\b/i,
];

function sanitizeInput(raw: string): string {
  return raw
    .replace(/\0/g, '')
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim();
}

function hasThreat(raw: string): boolean {
  return INJECTION_PATTERNS.some((pattern) => pattern.test(raw));
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateContactPayload(email: string, message: string) {
  const errors: { email?: string; message?: string } = {};
  if (hasThreat(email)) errors.email = 'Blocked potentially unsafe characters in email input.';
  if (hasThreat(message)) errors.message = 'Blocked unsafe script or injection syntax in message.';

  const sanitizedEmail = sanitizeInput(email).slice(0, 160);
  const sanitizedMessage = sanitizeInput(message).slice(0, 2000);
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!errors.email) {
    if (!sanitizedEmail) errors.email = 'Please enter your email address so Harsh can reply.';
    else if (!emailPattern.test(sanitizedEmail)) errors.email = 'That does not look like a valid email address.';
  }
  if (!errors.message) {
    if (!sanitizedMessage) errors.message = 'Please write a short message before sending.';
    else if (sanitizedMessage.length < 5) errors.message = 'Message is a little too short (at least 5 characters).';
    else if (message.trim().length > 2000) errors.message = 'Message exceeds 2000 characters — keep it concise!';
  }

  return {
    valid: Object.keys(errors).length === 0,
    sanitizedEmail,
    sanitizedMessage,
    errors,
  };
}

async function trySendViaSmtp(senderEmail: string, message: string): Promise<boolean> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (!smtpUser || !smtpPass) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const recipient = process.env.CONTACT_RECEIVER_EMAIL || OWNER_EMAIL;
  const safeEmail = escapeHtml(senderEmail);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br/>');

  await transporter.sendMail({
    from: `"Harsh Portfolio" <${smtpUser}>`,
    to: recipient,
    replyTo: senderEmail,
    subject: `New Portfolio Message from ${senderEmail}`,
    text: `Sender Email: ${senderEmail}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
        <h2>New Portfolio Inquiry for Harsh Bhadoria</h2>
        <p><strong>From:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <blockquote style="padding: 12px 16px; background: #f1f5f9; border-radius: 8px;">${safeMessage}</blockquote>
      </div>
    `,
  });

  return true;
}

async function trySendViaWeb3Forms(senderEmail: string, message: string): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return false;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Portfolio Inquiry from ${senderEmail}`,
        from_name: 'Harsh Bhadoria Portfolio',
        email: senderEmail,
        replyto: senderEmail,
        message,
      }),
      signal: controller.signal,
    });
    const parsed = (await response.json()) as { success?: boolean };
    return Boolean(response.ok && parsed?.success);
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

async function tryRelayViaFormSubmit(
  senderEmail: string,
  message: string,
  originHeader: string,
): Promise<{ delivered: boolean; needsActivation: boolean }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: originHeader,
        Referer: `${originHeader}/`,
      },
      body: JSON.stringify({
        email: senderEmail,
        message,
        _subject: `Portfolio Message from ${senderEmail}`,
        _template: 'table',
      }),
      signal: controller.signal,
    });
    const text = await response.text();
    let parsed: { success?: string | boolean; message?: string } = {};
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = {};
    }
    const ok = parsed.success === 'true' || parsed.success === true;
    const needsActivation =
      !ok && typeof parsed.message === 'string' && parsed.message.toLowerCase().includes('activation');
    return { delivered: ok, needsActivation };
  } catch {
    return { delivered: false, needsActivation: false };
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req: any, res: any) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const forwardedFor = req.headers?.['x-forwarded-for'];
  const rawIp = Array.isArray(forwardedFor)
    ? forwardedFor[0]
    : String(forwardedFor || req.socket?.remoteAddress || 'unknown');
  const clientIp = rawIp.split(',')[0].trim().slice(0, 64);

  const now = Date.now();
  const timestamps = (ipRequestLog.get(clientIp) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    res.status(429).json({
      ok: false,
      error: 'Too many messages sent briefly. Please wait a minute and try again.',
    });
    return;
  }
  timestamps.push(now);
  ipRequestLog.set(clientIp, timestamps);

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
      return;
    }
  }

  if (typeof body?.honeypot === 'string' && body.honeypot.trim().length > 0) {
    res.status(400).json({ ok: false, error: 'Automated submission blocked.' });
    return;
  }

  const email = typeof body?.email === 'string' ? body.email : '';
  const message = typeof body?.message === 'string' ? body.message : '';
  const validation = validateContactPayload(email, message);

  if (!validation.valid) {
    res.status(400).json({
      ok: false,
      errors: validation.errors,
    });
    return;
  }

  const trimmedEmail = validation.sanitizedEmail;
  const trimmedMessage = validation.sanitizedMessage;
  const originHeader =
    typeof req.headers?.origin === 'string' && req.headers.origin.startsWith('https://')
      ? req.headers.origin
      : 'https://port-folio-gold-eight-66.vercel.app';

  let deliveryMode: 'smtp' | 'web3forms' | 'relay' | 'activation-required' | 'saved-with-mailto' =
    'saved-with-mailto';

  try {
    if (await trySendViaSmtp(trimmedEmail, trimmedMessage)) {
      deliveryMode = 'smtp';
    } else if (await trySendViaWeb3Forms(trimmedEmail, trimmedMessage)) {
      deliveryMode = 'web3forms';
    } else {
      const relayResult = await tryRelayViaFormSubmit(trimmedEmail, trimmedMessage, originHeader);
      if (relayResult.delivered) {
        deliveryMode = 'relay';
      } else if (relayResult.needsActivation) {
        deliveryMode = 'activation-required';
      }
    }
  } catch (err) {
    console.warn('Vercel contact transport fallback triggered:', err);
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedEmail}`);
  const mailBody = encodeURIComponent(`From: ${trimmedEmail}\n\n${trimmedMessage}`);
  const mailtoUrl = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${mailBody}`;

  res.status(200).json({
    ok: true,
    deliveryMode,
    recipient: OWNER_EMAIL,
    mailtoUrl,
    inquiry: {
      id: `inq_${Date.now().toString(36)}`,
      receivedAt: new Date().toISOString(),
    },
  });
}
