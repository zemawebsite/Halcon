const API_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE) ||
  'https://halcon-api.rojel-nigeria.workers.dev'

const TOKEN_KEY = 'halcon_admin_token'
const ADMIN_USER_KEY = 'halcon_admin_user'

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export function setAuthSession(token, admin) {
  try {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(admin))
  } catch {
    // ignore storage errors
  }
}

export function getStoredAdmin() {
  try {
    const raw = localStorage.getItem(ADMIN_USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearAuthSession() {
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(ADMIN_USER_KEY)
  } catch {
    // ignore
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = getAuthToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}

export const halconApi = {
  getHealth: () => request('/api/health'),
  getSiteContent: () => request('/api/site-content'),
  saveSiteContent: (content) => request('/api/site-content', { method: 'PUT', body: { content }, auth: true }),

  // Inquiries
  submitInquiry: (payload) => request('/api/inquiries', { method: 'POST', body: payload }),
  getInquiries: () => request('/api/inquiries', { auth: true }),
  updateInquiryStatus: (id, status) =>
    request(`/api/inquiries/${encodeURIComponent(id)}`, { method: 'PATCH', body: { status }, auth: true }),

  // Auth & OTP
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password } }),
  verifyOtp: (email, code) => request('/api/auth/verify-otp', { method: 'POST', body: { email, code } }),
  resendOtp: (email) => request('/api/auth/resend-otp', { method: 'POST', body: { email } }),
  logout: () => request('/api/auth/logout', { method: 'POST', auth: true }),

  // Admin Accounts
  getAdmins: () => request('/api/admins', { auth: true }),
  createAdmin: (payload) => request('/api/admins', { method: 'POST', body: payload, auth: true }),
  deleteAdmin: (id) => request(`/api/admins/${encodeURIComponent(id)}`, { method: 'DELETE', auth: true }),

  // Newsletter
  subscribeNewsletter: (payload) => request('/api/newsletter/subscribe', { method: 'POST', body: payload }),
  getSubscribers: () => request('/api/newsletter/subscribers', { auth: true }),
  deleteSubscriber: (id) =>
    request(`/api/newsletter/subscribers/${encodeURIComponent(id)}`, { method: 'DELETE', auth: true }),
  broadcastNewsletter: (payload) => request('/api/newsletter/broadcast', { method: 'POST', body: payload, auth: true }),

  // Emails & Templates
  getEmailLogs: () => request('/api/emails/logs', { auth: true }),
  sendTestEmail: (to, template) =>
    request('/api/emails/test', { method: 'POST', body: { to, template }, auth: true }),

  // Push Notifications
  subscribePush: (subscription) => request('/api/push/subscribe', { method: 'POST', body: subscription, auth: true }),
  sendTestPush: () => request('/api/push/test', { method: 'POST', auth: true }),

  // Edge Media Storage (Upload & Delete)
  uploadMedia: (dataUrl, key) =>
    request('/api/media/upload', { method: 'POST', body: { dataUrl, key }, auth: true }),
  deleteMedia: (key) =>
    request(`/api/media/${encodeURIComponent(key)}`, { method: 'DELETE', auth: true }),
}

export const getStoredToken = getAuthToken
export const fetchSiteContent = halconApi.getSiteContent
export const saveSiteContentRemote = halconApi.saveSiteContent
export const submitInquiry = halconApi.submitInquiry
export const subscribeNewsletter = halconApi.subscribeNewsletter

