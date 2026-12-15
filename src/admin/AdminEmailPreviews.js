// Client-side HTML preview builders for HALCON Admin Email & Newsletter tabs

function esc(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function wrapPreview({ badge, title, bodyHtml }) {
  return `<!doctype html>
<html><head><meta charset="utf-8" /></head>
<body style="margin:0;padding:16px;background:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:2px solid #0B2A5E;">
    <div style="background:#0B2A5E;padding:18px 22px;border-bottom:4px solid #13489C;color:#FFFFFF;">
      <div style="font-size:17px;font-weight:800;letter-spacing:0.06em;">HALCON</div>
      <div style="font-size:11px;color:#CBD5E1;margin-top:2px;">Engineers &amp; Builders &bull; Est. 1974</div>
    </div>
    <div style="padding:22px;">
      ${badge ? `<span style="display:inline-block;background:#EBF2FC;color:#13489C;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;padding:4px 10px;border-radius:999px;border:1px solid #CBD5E1;margin-bottom:10px;">${esc(badge)}</span>` : ''}
      <h2 style="margin:0 0 12px 0;font-size:18px;color:#0B2A5E;">${esc(title)}</h2>
      ${bodyHtml}
    </div>
    <div style="background:#071D42;padding:14px 22px;color:#CBD5E1;font-size:11px;line-height:1.5;">
      <strong style="color:#FFFFFF;">HALCON Engineering Associates Limited</strong><br/>
      Km. 8, Enugu - Abakaliki Road, Independence Layout Phase II, Enugu 400102 • Tel: +234-42-551418
    </div>
  </div>
</body></html>`
}

export function buildNewsletterPreviewHtml({ badge, subject, body, ctaLabel, ctaUrl }) {
  const paras = String(body || '')
    .split(/\n+/)
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 12px 0;font-size:13px;line-height:1.65;color:#334155;">${esc(p)}</p>`)
    .join('')
  const cta =
    ctaLabel && ctaUrl
      ? `<div style="margin-top:16px;"><a href="${esc(ctaUrl)}" style="display:inline-block;background:#13489C;color:#FFFFFF;font-size:13px;font-weight:700;padding:10px 20px;border-radius:8px;text-decoration:none;">${esc(ctaLabel)} &rarr;</a></div>`
      : ''
  return wrapPreview({
    badge: badge || 'Engineering Dispatch',
    title: subject || 'HALCON Engineering Update',
    bodyHtml: paras + cta,
  })
}

export function buildTemplatePreviewHtml(templateKey) {
  if (templateKey === 'otp') {
    return wrapPreview({
      badge: 'Security Verification',
      title: 'Your 6-Digit Admin Login Code',
      bodyHtml: `
        <p style="margin:0 0 14px 0;font-size:13px;color:#334155;">Use this one-time passcode to complete sign-in to the HALCON Admin Portal.</p>
        <div style="background:#071D42;border:2px solid #13489C;border-radius:10px;padding:18px;text-align:center;margin:14px 0;">
          <div style="font-family:Courier New,monospace;font-size:28px;font-weight:800;letter-spacing:8px;color:#FFFFFF;">4 8 2 9 1 5</div>
          <div style="display:inline-block;margin-top:8px;background:#13489C;color:#FFFFFF;font-size:10px;font-weight:700;padding:3px 10px;border-radius:999px;">EXPIRES IN 5 MINUTES</div>
        </div>
      `,
    })
  }
  if (templateKey === 'welcome_admin') {
    return wrapPreview({
      badge: 'Admin Invitation',
      title: 'Your HALCON Admin Account Is Ready',
      bodyHtml: `
        <p style="margin:0 0 12px 0;font-size:13px;color:#334155;">You have been invited to the HALCON Engineering Associates Limited management portal.</p>
        <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:12px;font-size:12px;line-height:1.8;">
          <div><strong>Role:</strong> Project Director</div>
          <div><strong>Security:</strong> Protected with 6-digit 5-minute Email OTP</div>
        </div>
      `,
    })
  }
  if (templateKey === 'quote_client') {
    return wrapPreview({
      badge: 'Request Confirmed',
      title: 'Thank You for Contacting HALCON',
      bodyHtml: `
        <p style="margin:0 0 12px 0;font-size:13px;color:#334155;">Our engineering desk has received your project brief and is working on it. Further updates will be sent to your email.</p>
        <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:12px;font-size:12px;line-height:1.8;">
          <div><strong>Discipline:</strong> Bridge Construction</div>
          <div><strong>Office:</strong> Enugu Head Office</div>
        </div>
      `,
    })
  }
  return wrapPreview({
    badge: 'New Lead Alert',
    title: 'New Project Brief & Consultation Received',
    bodyHtml: `
      <p style="margin:0 0 12px 0;font-size:13px;color:#334155;">A new client project inquiry has been logged in the HALCON Admin Inbox.</p>
      <div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:12px;font-size:12px;line-height:1.8;">
        <div><strong>Client:</strong> Dr. Chinedu Okafor</div>
        <div><strong>Discipline:</strong> EPC Contract Services</div>
      </div>
    `,
  })
}
