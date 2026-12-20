import {
  buildOtpEmail,
  buildAdminWelcomeEmail,
  buildConsultationClientEmail,
  buildConsultationStatusEmail,
  buildQuoteTeamAlertEmail,
  buildNewsletterWelcomeEmail,
  buildNewsletterBroadcastEmail,
} from './emailTemplates.js'
import { sendWebPushNotification } from './webPush.js'

const PRIMARY_DEFAULT_EMAIL = 'admin@halconengineering.com'
const PRIMARY_DEFAULT_PASS = 'Halcon@2026!'
const PRIMARY_DEFAULT_NAME = 'Engr. Nnanyelugo Onyemelukwe'
const OTP_TTL_MS = 5 * 60 * 1000
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

function corsHeaders(env, request) {
  const origin = request.headers.get('Origin') || '*'
  const allowed = env.ALLOWED_ORIGIN && env.ALLOWED_ORIGIN !== '*' ? env.ALLOWED_ORIGIN : origin
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  }
}

function json(data, status = 200, env = {}, request = new Request('https://localhost')) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(env, request),
    },
  })
}

function toHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function randomHex(lenBytes = 16) {
  const buf = new Uint8Array(lenBytes)
  crypto.getRandomValues(buf)
  return toHex(buf)
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return toHex(new Uint8Array(digest))
}

async function hashPassword(password, saltHex) {
  const enc = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ])
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: enc.encode(saltHex),
      iterations: 100000,
    },
    keyMaterial,
    256,
  )
  return toHex(new Uint8Array(bits))
}

function generateSixDigitOtp() {
  const arr = new Uint32Array(1)
  crypto.getRandomValues(arr)
  return String(100000 + (arr[0] % 900000))
}

function extractEmail(contactInfo = '') {
  const match = String(contactInfo).match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
  return match ? match[0].toLowerCase() : null
}

async function ensurePrimaryAdmin(env) {
  const primaryEmail = (env.PRIMARY_ADMIN_EMAIL || PRIMARY_DEFAULT_EMAIL).trim().toLowerCase()
  const existing = await env.DB.prepare('SELECT id FROM admin_users WHERE email = ?')
    .bind(primaryEmail)
    .first()
  if (existing) return

  const salt = randomHex(16)
  const passwordHash = await hashPassword(env.PRIMARY_ADMIN_PASSWORD || PRIMARY_DEFAULT_PASS, salt)
  await env.DB.prepare(
    `INSERT INTO admin_users (id, email, full_name, role, password_hash, password_salt, bypass_otp, created_by)
     VALUES (?, ?, ?, 'Primary Administrator', ?, ?, 1, 'system')`,
  )
    .bind(
      `adm_${randomHex(8)}`,
      primaryEmail,
      env.PRIMARY_ADMIN_NAME || PRIMARY_DEFAULT_NAME,
      passwordHash,
      salt,
    )
    .run()
}

async function requireAdmin(request, env) {
  const authHeader = request.headers.get('Authorization') || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : ''
  if (!token) return null
  const session = await env.DB.prepare(
    'SELECT token, email, full_name, role, expires_at FROM admin_sessions WHERE token = ?',
  )
    .bind(token)
    .first()
  if (!session) return null
  if (new Date(session.expires_at).getTime() < Date.now()) {
    await env.DB.prepare('DELETE FROM admin_sessions WHERE token = ?').bind(token).run()
    return null
  }
  return session
}

async function logAudit(env, actorEmail, action, target) {
  try {
    await env.DB.prepare(
      'INSERT INTO admin_audit_log (actor_email, action, target) VALUES (?, ?, ?)',
    )
      .bind(actorEmail, action, target)
      .run()
  } catch {
    // Non-fatal
  }
}

async function sendEmail(env, { to, template, subject, html }) {
  const id = `eml_${randomHex(8)}`
  if (!env.RESEND_API_KEY) {
    await env.DB.prepare(
      `INSERT INTO email_logs (id, recipient, template, subject, status, provider_info)
       VALUES (?, ?, ?, ?, 'queued_no_key', 'Email delivery key not configured yet')`,
    )
      .bind(id, to, template, subject)
      .run()
    return { sent: false, status: 'queued_no_key' }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.EMAIL_FROM || 'HALCON Engineering <onboarding@resend.dev>',
        to: [to],
        subject,
        html,
      }),
    })
    const data = await res.json().catch(() => ({}))
    const status = res.ok ? 'sent' : 'failed'
    await env.DB.prepare(
      `INSERT INTO email_logs (id, recipient, template, subject, status, provider_info)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
      .bind(id, to, template, subject, status, JSON.stringify(data).slice(0, 300))
      .run()
    return { sent: res.ok, status, data }
  } catch (err) {
    await env.DB.prepare(
      `INSERT INTO email_logs (id, recipient, template, subject, status, provider_info)
       VALUES (?, ?, ?, ?, 'error', ?)`,
    )
      .bind(id, to, template, subject, String(err.message || err).slice(0, 300))
      .run()
    return { sent: false, status: 'error' }
  }
}

async function broadcastPushToAdmins(env, payloadObj) {
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_JWK) {
    return { sent: 0, configured: false }
  }
  let privateJwk
  try {
    privateJwk =
      typeof env.VAPID_PRIVATE_JWK === 'string'
        ? JSON.parse(env.VAPID_PRIVATE_JWK)
        : env.VAPID_PRIVATE_JWK
  } catch {
    return { sent: 0, configured: false }
  }

  const rows = await env.DB.prepare(
    'SELECT endpoint, p256dh, auth, admin_email FROM push_subscriptions',
  ).all()
  const subs = rows.results || []
  let sent = 0
  let cleaned = 0

  for (const sub of subs) {
    try {
      const result = await sendWebPushNotification(sub, payloadObj, {
        publicKey: env.VAPID_PUBLIC_KEY,
        privateJwk,
        subject: `mailto:${env.PRIMARY_ADMIN_EMAIL || PRIMARY_DEFAULT_EMAIL}`,
      })
      if (result.ok) {
        sent += 1
      } else if (result.status === 404 || result.status === 410) {
        await env.DB.prepare('DELETE FROM push_subscriptions WHERE endpoint = ?')
          .bind(sub.endpoint)
          .run()
        cleaned += 1
      }
    } catch {
      // Continue notifying other devices
    }
  }
  return { sent, total: subs.length, cleaned, configured: true }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env, request) })
    }

    const url = new URL(request.url)
    const path = url.pathname.replace(/\/+$/, '') || '/'
    const method = request.method.toUpperCase()

    try {
      await ensurePrimaryAdmin(env)

      // 1. Health check
      if (method === 'GET' && path === '/api/health') {
        return json(
          {
            ok: true,
            d1: Boolean(env.DB),
            webPush: Boolean(env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_JWK),
            emailConfigured: Boolean(env.RESEND_API_KEY),
            vapidPublicKey: env.VAPID_PUBLIC_KEY || '',
          },
          200,
          env,
          request,
        )
      }

      // 2. Public Site Content Read
      if (method === 'GET' && path === '/api/site-content') {
        const row = await env.DB.prepare(
          "SELECT payload, updated_at FROM site_content WHERE slug = 'main'",
        ).first()
        if (!row) {
          return json({ ok: true, payload: null, updatedAt: null }, 200, env, request)
        }
        return json(
          { ok: true, payload: JSON.parse(row.payload), updatedAt: row.updated_at },
          200,
          env,
          request,
        )
      }

      // 3. Admin Site Content Save
      if (method === 'PUT' && path === '/api/site-content') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const body = await request.json()
        const payloadStr = JSON.stringify(body.payload ?? body)
        await env.DB.prepare(
          `INSERT INTO site_content (slug, payload, updated_at)
           VALUES ('main', ?, datetime('now'))
           ON CONFLICT(slug) DO UPDATE SET payload = excluded.payload, updated_at = datetime('now')`,
        )
          .bind(payloadStr)
          .run()
        await logAudit(env, session.email, 'update_site_content', 'main')
        return json({ ok: true, updatedAt: new Date().toISOString() }, 200, env, request)
      }

      // 4. Public Inquiry / Consultation Submission
      if (method === 'POST' && path === '/api/inquiries') {
        const body = await request.json()
        const clientName = String(body.client_name || body.name || '').trim()
        const discipline = String(body.discipline || 'Civil & Structural Engineering').trim()
        if (!clientName) {
          return json({ error: 'Client name is required.' }, 400, env, request)
        }
        const id = `inq_${randomHex(8)}`
        const organization = String(body.organization || '').trim()
        const contactInfo = String(
          body.contact_info || [body.phone, body.email].filter(Boolean).join(' • '),
        ).trim()
        const terrain = String(body.terrain || 'In-Office / Site Consultation').trim()
        const preferredHub = String(body.preferred_hub || 'Enugu Head Office').trim()
        const notes = String(body.notes || body.details || '').trim()

        await env.DB.prepare(
          `INSERT INTO project_inquiries (id, client_name, organization, contact_info, discipline, terrain, preferred_hub, notes, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'New')`,
        )
          .bind(id, clientName, organization, contactInfo, discipline, terrain, preferredHub, notes)
          .run()

        // Background email & Web Push notifications
        ctx.waitUntil(
          (async () => {
            const clientEmail = body.email || extractEmail(contactInfo)
            if (clientEmail) {
              const clientTpl = buildConsultationClientEmail({
                clientName,
                organization,
                contactInfo,
                discipline,
                terrain,
                preferredHub,
                notes,
              })
              await sendEmail(env, { to: clientEmail, template: 'quote_client', ...clientTpl })
            }
            const adminRows = await env.DB.prepare('SELECT email FROM admin_users').all()
            const adminRecipients = Array.from(
              new Set(
                [
                  ...(adminRows.results || []).map((r) => String(r.email || '').trim().toLowerCase()),
                  ...(env.NOTIFY_EMAIL ? [String(env.NOTIFY_EMAIL).trim().toLowerCase()] : []),
                ].filter((e) => e && e.includes('@')),
              ),
            )
            const teamTpl = buildQuoteTeamAlertEmail({
              clientName,
              organization,
              contactInfo,
              discipline,
              terrain,
              preferredHub,
              notes,
            })
            for (const adminEmail of adminRecipients) {
              await sendEmail(env, { to: adminEmail, template: 'quote_team', ...teamTpl })
            }

            await broadcastPushToAdmins(env, {
              title: 'New HALCON Project Brief',
              body: `${clientName}${organization ? ` (${organization})` : ''} — ${discipline}`,
              tag: `inquiry-${id}`,
              url: '/Halcon/admin/',
            })
          })(),
        )

        return json({ ok: true, id }, 201, env, request)
      }

      // 5. Admin List Inquiries
      if (method === 'GET' && path === '/api/inquiries') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const rows = await env.DB.prepare(
          'SELECT * FROM project_inquiries ORDER BY datetime(created_at) DESC LIMIT 200',
        ).all()
        return json({ ok: true, inquiries: rows.results || [] }, 200, env, request)
      }

      // 6. Admin Update Inquiry Status
      if (method === 'PATCH' && path.startsWith('/api/inquiries/')) {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const id = path.split('/').pop()
        const body = await request.json()
        const status = String(body.status || '').trim()
        const allowedStatuses = ['New', 'Reviewing', 'Proposal Sent', 'Archived']
        if (!allowedStatuses.includes(status)) {
          return json({ error: 'Invalid status value.' }, 400, env, request)
        }
        const existing = await env.DB.prepare('SELECT * FROM project_inquiries WHERE id = ?')
          .bind(id)
          .first()
        if (!existing) return json({ error: 'Inquiry not found.' }, 404, env, request)

        await env.DB.prepare('UPDATE project_inquiries SET status = ? WHERE id = ?')
          .bind(status, id)
          .run()
        await logAudit(env, session.email, `inquiry_status_${status}`, id)

        const clientEmail = extractEmail(existing.contact_info)
        if (clientEmail) {
          ctx.waitUntil(
            (async () => {
              const tpl = buildConsultationStatusEmail({
                clientName: existing.client_name,
                discipline: existing.discipline,
                status,
              })
              await sendEmail(env, { to: clientEmail, template: 'status_update', ...tpl })
            })(),
          )
        }

        return json({ ok: true, id, status }, 200, env, request)
      }

      // 7. Admin Login (Primary bypasses OTP; all added admins get 6-digit 5-min OTP)
      if (method === 'POST' && path === '/api/auth/login') {
        const body = await request.json()
        const email = String(body.email || '').trim().toLowerCase()
        const password = String(body.password || '')
        if (!email || !password) {
          return json({ error: 'Email and password are required.' }, 400, env, request)
        }
        const user = await env.DB.prepare('SELECT * FROM admin_users WHERE email = ?')
          .bind(email)
          .first()
        if (!user) {
          return json({ error: 'Invalid email or password.' }, 401, env, request)
        }
        const computed = await hashPassword(password, user.password_salt)
        if (computed !== user.password_hash) {
          return json({ error: 'Invalid email or password.' }, 401, env, request)
        }

        if (user.bypass_otp === 1) {
          const token = randomHex(32)
          const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString()
          await env.DB.prepare(
            `INSERT INTO admin_sessions (token, email, full_name, role, expires_at)
             VALUES (?, ?, ?, ?, ?)`,
          )
            .bind(token, user.email, user.full_name, user.role, expiresAt)
            .run()
          await logAudit(env, user.email, 'admin_login_direct', user.email)
          return json(
            {
              ok: true,
              requiresOtp: false,
              token,
              admin: {
                id: user.id,
                email: user.email,
                fullName: user.full_name,
                role: user.role,
                bypassOtp: true,
              },
            },
            200,
            env,
            request,
          )
        }

        // Standard admin -> generate 6-digit 5-minute OTP
        await env.DB.prepare('UPDATE admin_otp_codes SET used = 1 WHERE email = ? AND used = 0')
          .bind(email)
          .run()
        const otp = generateSixDigitOtp()
        const codeHash = await sha256Hex(`${email}:${otp}`)
        const expiresAt = new Date(Date.now() + OTP_TTL_MS).toISOString()
        await env.DB.prepare(
          `INSERT INTO admin_otp_codes (id, email, code_hash, purpose, expires_at, used)
           VALUES (?, ?, ?, 'login', ?, 0)`,
        )
          .bind(`otp_${randomHex(8)}`, email, codeHash, expiresAt)
          .run()

        const otpTpl = buildOtpEmail({ code: otp, fullName: user.full_name })
        await sendEmail(env, { to: email, template: 'otp', ...otpTpl })

        return json(
          {
            ok: true,
            requiresOtp: true,
            email,
            expiresInSeconds: 300,
          },
          200,
          env,
          request,
        )
      }

      // 8. Verify 6-Digit OTP
      if (method === 'POST' && path === '/api/auth/verify-otp') {
        const body = await request.json()
        const email = String(body.email || '').trim().toLowerCase()
        const code = String(body.code || '').replace(/\D/g, '')
        if (!email || code.length !== 6) {
          return json({ error: 'Please enter the 6-digit verification code.' }, 400, env, request)
        }
        const codeHash = await sha256Hex(`${email}:${code}`)
        const record = await env.DB.prepare(
          `SELECT * FROM admin_otp_codes
           WHERE email = ? AND code_hash = ? AND used = 0
           ORDER BY datetime(created_at) DESC LIMIT 1`,
        )
          .bind(email, codeHash)
          .first()
        if (!record) {
          return json({ error: 'Invalid verification code.' }, 401, env, request)
        }
        if (new Date(record.expires_at).getTime() < Date.now()) {
          await env.DB.prepare('UPDATE admin_otp_codes SET used = 1 WHERE id = ?')
            .bind(record.id)
            .run()
          return json({ error: 'Verification code has expired. Please request a new code.' }, 401, env, request)
        }

        await env.DB.prepare('UPDATE admin_otp_codes SET used = 1 WHERE id = ?')
          .bind(record.id)
          .run()
        const user = await env.DB.prepare('SELECT * FROM admin_users WHERE email = ?')
          .bind(email)
          .first()
        if (!user) return json({ error: 'Account not found.' }, 404, env, request)

        const token = randomHex(32)
        const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString()
        await env.DB.prepare(
          `INSERT INTO admin_sessions (token, email, full_name, role, expires_at)
           VALUES (?, ?, ?, ?, ?)`,
        )
          .bind(token, user.email, user.full_name, user.role, expiresAt)
          .run()
        await logAudit(env, user.email, 'admin_login_otp', user.email)

        return json(
          {
            ok: true,
            token,
            admin: {
              id: user.id,
              email: user.email,
              fullName: user.full_name,
              role: user.role,
              bypassOtp: user.bypass_otp === 1,
            },
          },
          200,
          env,
          request,
        )
      }

      // 9. Resend 6-Digit OTP
      if (method === 'POST' && path === '/api/auth/resend-otp') {
        const body = await request.json()
        const email = String(body.email || '').trim().toLowerCase()
        const user = await env.DB.prepare('SELECT * FROM admin_users WHERE email = ?')
          .bind(email)
          .first()
        if (!user) return json({ error: 'Account not found.' }, 404, env, request)

        await env.DB.prepare('UPDATE admin_otp_codes SET used = 1 WHERE email = ? AND used = 0')
          .bind(email)
          .run()
        const otp = generateSixDigitOtp()
        const codeHash = await sha256Hex(`${email}:${otp}`)
        const expiresAt = new Date(Date.now() + OTP_TTL_MS).toISOString()
        await env.DB.prepare(
          `INSERT INTO admin_otp_codes (id, email, code_hash, purpose, expires_at, used)
           VALUES (?, ?, ?, 'login', ?, 0)`,
        )
          .bind(`otp_${randomHex(8)}`, email, codeHash, expiresAt)
          .run()

        const otpTpl = buildOtpEmail({ code: otp, fullName: user.full_name })
        await sendEmail(env, { to: email, template: 'otp', ...otpTpl })
        return json({ ok: true, expiresInSeconds: 300 }, 200, env, request)
      }

      // 10. Logout
      if (method === 'POST' && path === '/api/auth/logout') {
        const authHeader = request.headers.get('Authorization') || ''
        const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : ''
        if (token) {
          await env.DB.prepare('DELETE FROM admin_sessions WHERE token = ?').bind(token).run()
        }
        return json({ ok: true }, 200, env, request)
      }

      // 11. List Admin Users
      if (method === 'GET' && path === '/api/admins') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const rows = await env.DB.prepare(
          'SELECT id, email, full_name, role, bypass_otp, created_by, created_at FROM admin_users ORDER BY bypass_otp DESC, datetime(created_at) ASC',
        ).all()
        return json({ ok: true, admins: rows.results || [] }, 200, env, request)
      }

      // 12. Create Admin User
      if (method === 'POST' && path === '/api/admins') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const body = await request.json()
        const email = String(body.email || '').trim().toLowerCase()
        const fullName = String(body.full_name || body.fullName || '').trim()
        const role = String(body.role || 'Administrator').trim()
        const password = String(body.password || '')

        if (!email || !fullName || password.length < 8) {
          return json(
            { error: 'Valid email, full name, and password (min 8 chars) are required.' },
            400,
            env,
            request,
          )
        }
        const existing = await env.DB.prepare('SELECT id FROM admin_users WHERE email = ?')
          .bind(email)
          .first()
        if (existing) {
          return json({ error: 'An administrator with this email already exists.' }, 409, env, request)
        }

        const id = `adm_${randomHex(8)}`
        const salt = randomHex(16)
        const passwordHash = await hashPassword(password, salt)
        await env.DB.prepare(
          `INSERT INTO admin_users (id, email, full_name, role, password_hash, password_salt, bypass_otp, created_by)
           VALUES (?, ?, ?, ?, ?, ?, 0, ?)`,
        )
          .bind(id, email, fullName, role, passwordHash, salt, session.email)
          .run()

        await logAudit(env, session.email, 'create_admin', email)
        const welcomeTpl = buildAdminWelcomeEmail({ email, fullName, role })
        ctx.waitUntil(sendEmail(env, { to: email, template: 'welcome_admin', ...welcomeTpl }))

        return json({ ok: true, id, email, fullName, role }, 201, env, request)
      }

      // 13. Delete Admin User (non-primary only)
      if (method === 'DELETE' && path.startsWith('/api/admins/')) {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const id = path.split('/').pop()
        const target = await env.DB.prepare('SELECT * FROM admin_users WHERE id = ?')
          .bind(id)
          .first()
        if (!target) return json({ error: 'Admin account not found.' }, 404, env, request)
        if (target.bypass_otp === 1) {
          return json({ error: 'Primary administrator account cannot be removed.' }, 403, env, request)
        }
        await env.DB.prepare('DELETE FROM admin_sessions WHERE email = ?').bind(target.email).run()
        await env.DB.prepare('DELETE FROM admin_users WHERE id = ?').bind(id).run()
        await logAudit(env, session.email, 'delete_admin', target.email)
        return json({ ok: true }, 200, env, request)
      }

      // 14. Public Newsletter Subscribe
      if (method === 'POST' && path === '/api/newsletter/subscribe') {
        const body = await request.json()
        const email = String(body.email || '').trim().toLowerCase()
        const name = String(body.name || '').trim()
        if (!email || !email.includes('@')) {
          return json({ error: 'Please provide a valid email address.' }, 400, env, request)
        }
        const id = `sub_${randomHex(8)}`
        await env.DB.prepare(
          `INSERT INTO newsletter_subscribers (id, email, name, active)
           VALUES (?, ?, ?, 1)
           ON CONFLICT(email) DO UPDATE SET active = 1, name = COALESCE(NULLIF(excluded.name, ''), newsletter_subscribers.name)`,
        )
          .bind(id, email, name)
          .run()

        ctx.waitUntil(
          (async () => {
            const tpl = buildNewsletterWelcomeEmail({ name })
            await sendEmail(env, { to: email, template: 'newsletter_welcome', ...tpl })
            await broadcastPushToAdmins(env, {
              title: 'New Newsletter Subscriber',
              body: `${name ? `${name} (` : ''}${email}${name ? ')' : ''} subscribed to HALCON briefings.`,
              tag: `sub-${id}`,
              url: '/Halcon/admin/',
            })
          })(),
        )

        return json({ ok: true, email }, 201, env, request)
      }

      // 15. Admin List Newsletter Subscribers
      if (method === 'GET' && path === '/api/newsletter/subscribers') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const rows = await env.DB.prepare(
          'SELECT id, email, name, active, subscribed_at FROM newsletter_subscribers WHERE active = 1 ORDER BY datetime(subscribed_at) DESC',
        ).all()
        return json({ ok: true, subscribers: rows.results || [] }, 200, env, request)
      }

      // 16. Admin Delete Newsletter Subscriber
      if (method === 'DELETE' && path.startsWith('/api/newsletter/subscribers/')) {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const id = path.split('/').pop()
        await env.DB.prepare('DELETE FROM newsletter_subscribers WHERE id = ?').bind(id).run()
        await logAudit(env, session.email, 'delete_subscriber', id)
        return json({ ok: true }, 200, env, request)
      }

      // 17. Admin Broadcast Newsletter
      if (method === 'POST' && path === '/api/newsletter/broadcast') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const body = await request.json()
        const subject = String(body.subject || '').trim()
        const messageBody = String(body.body || '').trim()
        if (!subject || !messageBody) {
          return json({ error: 'Subject and message body are required.' }, 400, env, request)
        }
        const rows = await env.DB.prepare(
          'SELECT email FROM newsletter_subscribers WHERE active = 1',
        ).all()
        const subscribers = rows.results || []
        const tpl = buildNewsletterBroadcastEmail({
          badge: body.badge || 'HALCON ENGINEERING BRIEFING',
          subject,
          body: messageBody,
          ctaLabel: body.ctaLabel || '',
          ctaUrl: body.ctaUrl || '',
        })
        let sentCount = 0
        for (const sub of subscribers) {
          const r = await sendEmail(env, { to: sub.email, template: 'newsletter_broadcast', ...tpl })
          if (r.sent) sentCount += 1
        }
        await logAudit(env, session.email, 'newsletter_broadcast', `${subscribers.length} subscribers`)
        return json(
          { ok: true, total: subscribers.length, sent: sentCount, emailConfigured: Boolean(env.RESEND_API_KEY) },
          200,
          env,
          request,
        )
      }

      // 18. Admin Email Delivery Logs
      if (method === 'GET' && path === '/api/emails/logs') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const rows = await env.DB.prepare(
          'SELECT * FROM email_logs ORDER BY datetime(created_at) DESC LIMIT 50',
        ).all()
        return json(
          { ok: true, logs: rows.results || [], emailConfigured: Boolean(env.RESEND_API_KEY) },
          200,
          env,
          request,
        )
      }

      // 19. Admin Send Test Email
      if (method === 'POST' && path === '/api/emails/test') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const body = await request.json()
        const recipient = String(body.recipient || session.email).trim().toLowerCase()
        const template = String(body.template || 'otp')

        let tpl
        if (template === 'welcome_admin') {
          tpl = buildAdminWelcomeEmail({ email: recipient, fullName: session.full_name, role: session.role })
        } else if (template === 'quote_client') {
          tpl = buildConsultationClientEmail({
            clientName: 'Engr. Test Client',
            organization: 'Test Infrastructure Ltd',
            contactInfo: recipient,
            discipline: 'Bridge & Road Construction',
            terrain: 'Onshore Civil Works',
            preferredHub: 'Enugu Head Office',
            notes: 'Sample test brief sent from the HALCON Admin Portal.',
          })
        } else if (template === 'quote_team') {
          tpl = buildQuoteTeamAlertEmail({
            clientName: 'Engr. Test Client',
            organization: 'Test Infrastructure Ltd',
            contactInfo: recipient,
            discipline: 'EPC Contract Services',
            terrain: 'Onshore / Industrial',
            preferredHub: 'Enugu Head Office',
            notes: 'Sample team alert from the HALCON Admin Portal.',
          })
        } else {
          tpl = buildOtpEmail({ code: '482915', fullName: session.full_name })
        }

        const result = await sendEmail(env, { to: recipient, template: `test_${template}`, ...tpl })
        return json({ ok: true, ...result }, 200, env, request)
      }

      // 20. Admin Push Subscribe
      if (method === 'POST' && path === '/api/push/subscribe') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const body = await request.json()
        const endpoint = String(body.endpoint || '').trim()
        const p256dh = String(body.keys?.p256dh || body.p256dh || '').trim()
        const auth = String(body.keys?.auth || body.auth || '').trim()
        if (!endpoint || !p256dh || !auth) {
          return json({ error: 'Invalid push subscription payload.' }, 400, env, request)
        }
        await env.DB.prepare(
          `INSERT INTO push_subscriptions (endpoint, p256dh, auth, admin_email)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(endpoint) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth, admin_email = excluded.admin_email`,
        )
          .bind(endpoint, p256dh, auth, session.email)
          .run()
        return json({ ok: true }, 201, env, request)
      }

      // 21. Admin Push Test
      if (method === 'POST' && path === '/api/push/test') {
        const session = await requireAdmin(request, env)
        if (!session) return json({ error: 'Unauthorized' }, 401, env, request)
        const result = await broadcastPushToAdmins(env, {
          title: 'HALCON Admin Alerts Active',
          body: 'Background notifications are connected. New inquiries and subscribers will alert this device immediately.',
          tag: 'halcon-test-alert',
          url: '/Halcon/admin/',
        })
        return json({ ok: true, ...result }, 200, env, request)
      }

      return json({ error: 'Not found' }, 404, env, request)
    } catch (err) {
      console.error(JSON.stringify({ level: 'error', path, message: err.message }))
      return json({ error: 'Internal server error' }, 500, env, request)
    }
  },
}
