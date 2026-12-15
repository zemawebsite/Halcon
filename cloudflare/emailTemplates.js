// Branded Table-Based HTML Email Templates for HALCON Engineering Associates Limited
// Inline CSS only for universal Gmail / Outlook / Apple Mail compatibility

const BRAND = {
  name: 'HALCON Engineering Associates Limited',
  shortName: 'HALCON',
  tagline: 'Engineers & Builders • Est. 1974',
  primary: '#13489C',
  navy: '#0B2A5E',
  deep: '#071D42',
  silver: '#CBD5E1',
  muted: '#475569',
  bg: '#F1F5F9',
  logoUrl: 'https://zemawebsite.github.io/Halcon/icons/email-logo.png',
  siteUrl: 'https://zemawebsite.github.io/Halcon/',
  adminUrl: 'https://zemawebsite.github.io/Halcon/admin/',
  address: 'Km. 8, Enugu - Abakaliki Road, Independence Layout Phase II, Enugu 400102, Nigeria',
  phone: '+234-42-551418',
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function wrapEmailLayout({ badge, title, bodyHtml, footerNote = '' }) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background-color:${BRAND.bg};font-family:Arial,Helvetica,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:${BRAND.bg};padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:2px solid #0B2A5E;">
          <!-- Header -->
          <tr>
            <td style="background-color:${BRAND.navy};padding:24px 28px;border-bottom:4px solid ${BRAND.primary};">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="56" valign="middle">
                    <img src="${BRAND.logoUrl}" alt="${BRAND.shortName}" width="46" height="46" style="display:block;border-radius:6px;background-color:#FFFFFF;padding:2px;" />
                  </td>
                  <td valign="middle" style="padding-left:12px;">
                    <div style="font-size:18px;font-weight:800;color:#FFFFFF;letter-spacing:0.06em;">${BRAND.shortName}</div>
                    <div style="font-size:12px;color:${BRAND.silver};margin-top:2px;">${BRAND.tagline}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:28px;">
              ${badge ? `<div style="display:inline-block;background-color:#EBF2FC;color:${BRAND.primary};font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;padding:5px 12px;border-radius:999px;border:1px solid #CBD5E1;margin-bottom:14px;">${escapeHtml(badge)}</div>` : ''}
              <h1 style="margin:0 0 16px 0;font-size:22px;line-height:1.3;color:${BRAND.navy};font-weight:800;">${escapeHtml(title)}</h1>
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:${BRAND.deep};padding:20px 28px;color:${BRAND.silver};font-size:12px;line-height:1.6;">
              <div style="font-weight:700;color:#FFFFFF;margin-bottom:4px;">${BRAND.name}</div>
              <div>${BRAND.address}</div>
              <div>Tel: ${BRAND.phone}</div>
              ${footerNote ? `<div style="margin-top:10px;color:#94A3B8;font-size:11px;">${escapeHtml(footerNote)}</div>` : ''}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export function buildOtpEmail({ fullName, code }) {
  const spaced = String(code).split('').join(' ')
  return {
    subject: `${code} is your HALCON Admin verification code (expires in 5 minutes)`,
    html: wrapEmailLayout({
      badge: 'Security Verification',
      title: 'Your 6-Digit Admin Login Code',
      bodyHtml: `
        <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#334155;">
          Hello <strong>${escapeHtml(fullName || 'Administrator')}</strong>, use the one-time passcode below to complete your sign-in to the HALCON Admin Portal.
        </p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:20px 0;">
          <tr>
            <td align="center" style="background-color:${BRAND.deep};border-radius:10px;padding:24px;border:2px solid ${BRAND.primary};">
              <div style="font-family:'Courier New',Courier,monospace;font-size:34px;font-weight:800;letter-spacing:8px;color:#FFFFFF;">${escapeHtml(spaced)}</div>
              <div style="display:inline-block;margin-top:12px;background-color:${BRAND.primary};color:#FFFFFF;font-size:11px;font-weight:700;letter-spacing:0.14em;padding:4px 12px;border-radius:999px;">EXPIRES IN 5 MINUTES</div>
            </td>
          </tr>
        </table>
        <p style="margin:0;font-size:13px;line-height:1.6;color:#64748B;">
          If you did not request this login code, please ignore this message and notify the primary administrator immediately. Never share this passcode with anyone.
        </p>
      `,
      footerNote: 'Single-use verification code • Valid for 5 minutes only.',
    }),
  }
}

export function buildAdminWelcomeEmail({ fullName, email, role }) {
  return {
    subject: 'Welcome to the HALCON Admin Portal',
    html: wrapEmailLayout({
      badge: 'Admin Invitation',
      title: 'Your HALCON Admin Account Is Ready',
      bodyHtml: `
        <p style="margin:0 0 14px 0;font-size:14px;line-height:1.6;color:#334155;">
          Hello <strong>${escapeHtml(fullName)}</strong>, you have been granted access to the HALCON Engineering Associates Limited management portal.
        </p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;margin:16px 0;">
          <tr>
            <td style="padding:14px 18px;font-size:13px;line-height:1.8;color:#1E293B;">
              <div><strong>Login Email:</strong> ${escapeHtml(email)}</div>
              <div><strong>Assigned Role:</strong> ${escapeHtml(role || 'Administrator')}</div>
              <div><strong>Security:</strong> Protected with 6-digit 5-minute Email OTP on every sign-in.</div>
            </td>
          </tr>
        </table>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:22px 0;">
          <tr>
            <td style="background-color:${BRAND.primary};border-radius:8px;">
              <a href="${BRAND.adminUrl}" style="display:inline-block;padding:12px 24px;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;">Open HALCON Admin Portal &rarr;</a>
            </td>
          </tr>
        </table>
      `,
    }),
  }
}

export function buildConsultationClientEmail({ clientName, organization, contactInfo, discipline, terrain, preferredHub, notes }) {
  return {
    subject: 'We Received Your Project Consultation Request — HALCON',
    html: wrapEmailLayout({
      badge: 'Request Confirmed',
      title: 'Thank You for Contacting HALCON',
      bodyHtml: `
        <p style="margin:0 0 14px 0;font-size:14px;line-height:1.6;color:#334155;">
          Dear <strong>${escapeHtml(clientName)}</strong>, our engineering desk has received your project brief and consultation request. Our team is reviewing your details and will send further updates to your email.
        </p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;margin:16px 0;">
          <tr>
            <td style="padding:16px 18px;font-size:13px;line-height:1.8;color:#1E293B;">
              <div><strong>Client Name:</strong> ${escapeHtml(clientName)}</div>
              ${organization ? `<div><strong>Organization:</strong> ${escapeHtml(organization)}</div>` : ''}
              <div><strong>Contact:</strong> ${escapeHtml(contactInfo)}</div>
              <div><strong>Discipline:</strong> ${escapeHtml(discipline)}</div>
              <div><strong>Terrain / Mode:</strong> ${escapeHtml(terrain || 'In-Office Visit')}</div>
              <div><strong>Preferred Office:</strong> ${escapeHtml(preferredHub || 'Enugu Head Office')}</div>
              ${notes ? `<div style="margin-top:8px;"><strong>Project Brief:</strong><br/>${escapeHtml(notes)}</div>` : ''}
            </td>
          </tr>
        </table>
        <p style="margin:0;font-size:13px;color:#475569;line-height:1.6;">
          For urgent tender inquiries, reach our Enugu Head Office directly at <strong>${BRAND.phone}</strong>.
        </p>
      `,
    }),
  }
}

export function buildConsultationStatusEmail({ clientName, discipline, status }) {
  return {
    subject: `HALCON Project Brief Update: ${status}`,
    html: wrapEmailLayout({
      badge: 'Status Update',
      title: `Your Project Inquiry Is Now "${status}"`,
      bodyHtml: `
        <p style="margin:0 0 14px 0;font-size:14px;line-height:1.6;color:#334155;">
          Dear <strong>${escapeHtml(clientName)}</strong>, we are writing to inform you that your inquiry regarding <strong>${escapeHtml(discipline)}</strong> has been updated to:
        </p>
        <div style="display:inline-block;background-color:${BRAND.navy};color:#FFFFFF;font-size:14px;font-weight:700;padding:10px 20px;border-radius:8px;margin:8px 0 18px 0;">
          Status: ${escapeHtml(status)}
        </div>
        <p style="margin:0;font-size:13px;color:#475569;line-height:1.6;">
          Our engineers will reach out directly if additional drawings, BOQs, or site details are required.
        </p>
      `,
    }),
  }
}

export function buildQuoteTeamAlertEmail({ clientName, organization, contactInfo, discipline, terrain, preferredHub, notes }) {
  return {
    subject: `New HALCON Project Inquiry: ${discipline} — ${clientName}`,
    html: wrapEmailLayout({
      badge: 'New Lead Alert',
      title: 'New Project Brief & Consultation Received',
      bodyHtml: `
        <p style="margin:0 0 14px 0;font-size:14px;color:#334155;">A new inquiry has been logged in the HALCON Admin Inbox:</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;margin:14px 0;">
          <tr>
            <td style="padding:16px 18px;font-size:13px;line-height:1.8;color:#1E293B;">
              <div><strong>Client:</strong> ${escapeHtml(clientName)}</div>
              ${organization ? `<div><strong>Organization:</strong> ${escapeHtml(organization)}</div>` : ''}
              <div><strong>Contact:</strong> ${escapeHtml(contactInfo)}</div>
              <div><strong>Discipline:</strong> ${escapeHtml(discipline)}</div>
              <div><strong>Terrain:</strong> ${escapeHtml(terrain || 'In-Office Visit')}</div>
              <div><strong>Office:</strong> ${escapeHtml(preferredHub || 'Enugu Head Office')}</div>
              ${notes ? `<div style="margin-top:8px;"><strong>Notes:</strong><br/>${escapeHtml(notes)}</div>` : ''}
            </td>
          </tr>
        </table>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:20px 0;">
          <tr>
            <td style="background-color:${BRAND.primary};border-radius:8px;">
              <a href="${BRAND.adminUrl}" style="display:inline-block;padding:12px 22px;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;">Review in Admin Portal &rarr;</a>
            </td>
          </tr>
        </table>
      `,
    }),
  }
}

export function buildNewsletterWelcomeEmail({ name }) {
  return {
    subject: 'Welcome to HALCON Engineering Updates',
    html: wrapEmailLayout({
      badge: 'Newsletter',
      title: 'Subscribed to HALCON Engineering Briefings',
      bodyHtml: `
        <p style="margin:0 0 14px 0;font-size:14px;line-height:1.6;color:#334155;">
          Hello <strong>${escapeHtml(name || 'Valued Partner')}</strong>, thank you for subscribing to HALCON Engineering Associates Limited updates. You will receive major project milestones, civil &amp; EPC announcements, and technical insights.
        </p>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:18px 0;">
          <tr>
            <td style="background-color:${BRAND.primary};border-radius:8px;">
              <a href="${BRAND.siteUrl}" style="display:inline-block;padding:11px 22px;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;">Visit HALCON Website &rarr;</a>
            </td>
          </tr>
        </table>
      `,
    }),
  }
}

export function buildNewsletterBroadcastEmail({ badge, subject, body, ctaLabel, ctaUrl }) {
  const paragraphs = String(body || '')
    .split(/\n+/)
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 14px 0;font-size:14px;line-height:1.7;color:#334155;">${escapeHtml(p)}</p>`)
    .join('')

  const ctaBlock =
    ctaLabel && ctaUrl
      ? `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:20px 0;">
          <tr>
            <td style="background-color:${BRAND.primary};border-radius:8px;">
              <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:12px 24px;color:#FFFFFF;font-size:14px;font-weight:700;text-decoration:none;">${escapeHtml(ctaLabel)} &rarr;</a>
            </td>
          </tr>
        </table>`
      : ''

  return {
    subject: subject || 'HALCON Engineering Update',
    html: wrapEmailLayout({
      badge: badge || 'Engineering Dispatch',
      title: subject || 'HALCON Engineering Update',
      bodyHtml: `${paragraphs}${ctaBlock}`,
      footerNote: 'You are receiving this dispatch because you subscribed to HALCON Engineering updates.',
    }),
  }
}
