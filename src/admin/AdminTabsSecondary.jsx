import React, { useState } from 'react'
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Send,
  Eye,
  EyeOff,
  Mail,
  Shield,
  CheckCircle2,
  Building2,
  Edit3,
} from 'lucide-react'
import { halconApi } from '../lib/api'

const BROADCAST_PRESETS = [
  {
    label: 'Project Milestone',
    badge: 'Project Milestone',
    subject: 'HALCON Completes Major Civil & Bridge Infrastructure Phase',
    body: 'We are pleased to share a key milestone from our civil engineering division.\n\nOur teams continue to deliver high-integrity road, bridge, foundation, and turnkey EPC projects across Nigeria.',
    ctaLabel: 'Explore Executed Works',
    ctaUrl: 'https://zemawebsite.github.io/Halcon/#projects',
  },
  {
    label: 'EPC Tender Readiness',
    badge: 'EPC Advisory',
    subject: 'HALCON Engineering — Onshore, Swamp & Offshore EPC Mobilization',
    body: 'Planning a civil, structural steel, marine, or oil & gas facility project?\n\nOur Enugu Head Office engineering desk is available for technical scoping, BOQ reviews, and turnkey EPC execution.',
    ctaLabel: 'Request a Proposal',
    ctaUrl: 'https://zemawebsite.github.io/Halcon/',
  },
]

function buildBroadcastPreviewHtml({ badge, subject, body, ctaLabel, ctaUrl }) {
  const paras = String(body || '')
    .split(/\n+/)
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#334155;">${p}</p>`)
    .join('')
  const cta =
    ctaLabel && ctaUrl
      ? `<a href="${ctaUrl}" style="display:inline-block;margin-top:10px;background:#13489C;color:#fff;padding:10px 18px;border-radius:8px;font-size:13px;font-weight:700;text-decoration:none;">${ctaLabel} &rarr;</a>`
      : ''
  return `<!doctype html><html><body style="margin:0;padding:16px;background:#F1F5F9;font-family:Arial,sans-serif;">
    <div style="max-width:520px;margin:0 auto;background:#fff;border:2px solid #0B2A5E;border-radius:10px;overflow:hidden;">
      <div style="background:#0B2A5E;color:#fff;padding:16px 20px;border-bottom:4px solid #13489C;">
        <div style="font-size:16px;font-weight:800;letter-spacing:0.06em;">HALCON</div>
        <div style="font-size:11px;color:#CBD5E1;">Engineers &amp; Builders &bull; Est. 1974</div>
      </div>
      <div style="padding:20px;">
        <div style="display:inline-block;background:#EBF2FC;color:#13489C;font-size:10px;font-weight:700;padding:4px 10px;border-radius:999px;text-transform:uppercase;margin-bottom:10px;">${badge || 'Dispatch'}</div>
        <h2 style="margin:0 0 12px;font-size:18px;color:#0B2A5E;">${subject || 'HALCON Engineering Update'}</h2>
        ${paras}${cta}
      </div>
      <div style="background:#071D42;color:#CBD5E1;padding:14px 20px;font-size:11px;">
        HALCON Engineering Associates Limited &bull; Enugu, Nigeria &bull; +234-42-551418
      </div>
    </div>
  </body></html>`
}

export function LeadershipOfficesTab({ content, updateContent, onNotify }) {
  const [newOffice, setNewOffice] = useState({ name: '', address: '', phone: '', hours: 'Mon – Fri: 8:00 AM – 5:00 PM (WAT)', theme: 'light' })
  const [editingOfficeId, setEditingOfficeId] = useState(null)

  const addOffice = (e) => {
    e.preventDefault()
    if (!newOffice.name.trim() || !newOffice.address.trim()) return
    updateContent((prev) => ({
      ...prev,
      offices: [...(prev.offices || []), { ...newOffice, id: `office-${Date.now()}`, isHeadOffice: false }],
    }))
    setNewOffice({ name: '', address: '', phone: '', hours: 'Mon – Fri: 8:00 AM – 5:00 PM (WAT)', theme: 'light' })
    onNotify('Office location added.')
  }

  return (
    <div className="space-y-6">
      <div className="neo-card p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-halcon-navy">Executive Leadership &amp; Story</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-steel-700 mb-1">Managing Director Name</label>
            <input
              type="text"
              value={content.company.managingDirector || ''}
              onChange={(e) =>
                updateContent((prev) => ({ ...prev, company: { ...prev.company, managingDirector: e.target.value } }))
              }
              className="neo-input w-full px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-steel-700 mb-1">Leadership Focus / Title</label>
            <input
              type="text"
              value={content.company.managingDirectorFocus || ''}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  company: { ...prev.company, managingDirectorFocus: e.target.value },
                }))
              }
              className="neo-input w-full px-3.5 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-steel-700 mb-1">Our Story Heading</label>
          <input
            type="text"
            value={content.story.heading || ''}
            onChange={(e) =>
              updateContent((prev) => ({ ...prev, story: { ...prev.story, heading: e.target.value } }))
            }
            className="neo-input w-full px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="neo-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-halcon-navy">Office Locations</h2>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-steel-700 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(content.showRegionalOffices)}
              onChange={(e) => updateContent((prev) => ({ ...prev, showRegionalOffices: e.target.checked }))}
              className="w-4 h-4 accent-halcon-blue"
            />
            <span>Show Regional Hubs</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(content.offices || []).map((office) => (
            <div
              key={office.id}
              className={`rounded-xl border-2 border-halcon-navy p-4 ${
                office.theme === 'dark' ? 'bg-halcon-navy text-white' : 'bg-white text-steel-900'
              }`}
            >
              {editingOfficeId === office.id ? (
                <div className="space-y-2 text-steel-900">
                  <input
                    type="text"
                    value={office.name}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        offices: prev.offices.map((o) => (o.id === office.id ? { ...o, name: e.target.value } : o)),
                      }))
                    }
                    className="neo-input w-full px-3 py-1.5 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={office.address}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        offices: prev.offices.map((o) => (o.id === office.id ? { ...o, address: e.target.value } : o)),
                      }))
                    }
                    className="neo-input w-full px-3 py-1.5 text-sm"
                  />
                  <input
                    type="text"
                    value={office.phone}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        offices: prev.offices.map((o) => (o.id === office.id ? { ...o, phone: e.target.value } : o)),
                      }))
                    }
                    className="neo-input w-full px-3 py-1.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setEditingOfficeId(null)
                      onNotify('Office updated.')
                    }}
                    className="neo-btn bg-halcon-blue text-white text-xs font-bold px-3.5 py-1.5 rounded-lg"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <h3 className="font-bold text-sm">{office.name}</h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {!office.isHeadOffice && (
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              offices: prev.offices.map((o) =>
                                o.id === office.id ? { ...o, theme: o.theme === 'dark' ? 'light' : 'dark' } : o,
                              ),
                            }))
                          }
                          className="text-[11px] font-bold px-2 py-0.5 rounded border border-current"
                        >
                          {office.theme === 'dark' ? 'White Card' : 'Dark Card'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setEditingOfficeId(office.id)}
                        className="p-1 rounded hover:bg-white/15"
                        aria-label="Edit office"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {!office.isHeadOffice && (
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              offices: prev.offices.filter((o) => o.id !== office.id),
                            }))
                          }
                          className="p-1 rounded hover:text-red-400"
                          aria-label="Delete office"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-xs opacity-90 mt-2 leading-relaxed">{office.address}</p>
                  <p className="text-xs font-semibold mt-1.5">{office.phone}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={addOffice} className="pt-4 border-t border-steel-200 grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Branch Office Name"
            value={newOffice.name}
            onChange={(e) => setNewOffice({ ...newOffice, name: e.target.value })}
            className="neo-input px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Full Street Address"
            value={newOffice.address}
            onChange={(e) => setNewOffice({ ...newOffice, address: e.target.value })}
            className="neo-input px-3 py-2 text-sm"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Phone"
              value={newOffice.phone}
              onChange={(e) => setNewOffice({ ...newOffice, phone: e.target.value })}
              className="neo-input px-3 py-2 text-sm flex-1 min-w-0"
            />
            <button type="submit" className="neo-btn bg-halcon-blue text-white text-xs font-bold px-4 py-2 rounded-lg shrink-0">
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function FaqsTab({ content, updateContent, onNotify }) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [editId, setEditId] = useState(null)

  const addFaq = (e) => {
    e.preventDefault()
    if (!question.trim() || !answer.trim()) return
    updateContent((prev) => ({
      ...prev,
      faqs: [...(prev.faqs || []), { id: Date.now(), question: question.trim(), answer: answer.trim(), defaultOpen: false }],
    }))
    setQuestion('')
    setAnswer('')
    onNotify('FAQ added.')
  }

  const moveFaq = (index, dir) => {
    updateContent((prev) => {
      const list = [...(prev.faqs || [])]
      const target = index + dir
      if (target < 0 || target >= list.length) return prev
      ;[list[index], list[target]] = [list[target], list[index]]
      return { ...prev, faqs: list }
    })
  }

  return (
    <div className="space-y-6">
      <form onSubmit={addFaq} className="neo-card p-6 space-y-3">
        <h2 className="text-lg font-extrabold text-halcon-navy">Add Technical FAQ</h2>
        <input
          type="text"
          required
          placeholder="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="neo-input w-full px-3.5 py-2.5 text-sm"
        />
        <textarea
          rows={3}
          required
          placeholder="Detailed technical answer..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="neo-input w-full px-3.5 py-2.5 text-sm"
        />
        <button type="submit" className="neo-btn bg-halcon-blue text-white text-xs font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5">
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </button>
      </form>

      <div className="space-y-3">
        {(content.faqs || []).map((faq, idx) => (
          <div key={faq.id} className="neo-card p-5">
            {editId === faq.id ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.map((f) => (f.id === faq.id ? { ...f, question: e.target.value } : f)),
                    }))
                  }
                  className="neo-input w-full px-3 py-2 text-sm font-semibold"
                />
                <textarea
                  rows={3}
                  value={faq.answer}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.map((f) => (f.id === faq.id ? { ...f, answer: e.target.value } : f)),
                    }))
                  }
                  className="neo-input w-full px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    setEditId(null)
                    onNotify('FAQ saved.')
                  }}
                  className="neo-btn bg-halcon-blue text-white text-xs font-bold px-4 py-1.5 rounded-lg"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-halcon-navy">{faq.question}</h3>
                  <p className="text-xs text-steel-600 mt-1.5 leading-relaxed">{faq.answer}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button type="button" onClick={() => moveFaq(idx, -1)} className="p-1.5 rounded border border-steel-300 hover:bg-steel-100" title="Move Up">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => moveFaq(idx, 1)} className="p-1.5 rounded border border-steel-300 hover:bg-steel-100" title="Move Down">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setEditId(faq.id)} className="p-1.5 rounded border border-steel-300 hover:bg-steel-100" title="Edit">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateContent((prev) => ({ ...prev, faqs: prev.faqs.filter((f) => f.id !== faq.id) }))
                      onNotify('FAQ deleted.')
                    }}
                    className="p-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function InboxTab({ inquiries, onStatusChange }) {
  const statuses = ['New', 'Reviewing', 'Proposal Sent', 'Archived']

  return (
    <div className="space-y-4">
      <div className="neo-card p-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-halcon-navy">Project Brief &amp; Consultation Inbox</h2>
          <p className="text-xs text-steel-500 mt-0.5">
            Updating a status automatically dispatches a branded progress update to the client.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-halcon-ice text-halcon-blue text-xs font-bold">
          {inquiries.length} Total
        </span>
      </div>

      {inquiries.length === 0 ? (
        <div className="neo-card p-10 text-center text-sm text-steel-500">
          No project inquiries received yet. Submissions from the public website will appear here automatically.
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => (
            <div key={inq.id} className="neo-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-extrabold text-halcon-navy">{inq.client_name}</h3>
                  {inq.organization && (
                    <span className="text-xs px-2 py-0.5 rounded bg-steel-100 text-steel-700 font-medium">
                      {inq.organization}
                    </span>
                  )}
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-halcon-ice text-halcon-blue font-bold">
                    {inq.discipline}
                  </span>
                </div>
                <p className="text-xs text-steel-600">
                  {inq.contact_info} &bull; {inq.terrain} &bull; {inq.preferred_hub}
                </p>
                {inq.notes && <p className="text-xs text-steel-700 bg-steel-50 rounded-lg p-2.5 mt-2">{inq.notes}</p>}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <select
                  value={inq.status}
                  onChange={(e) => onStatusChange(inq.id, e.target.value)}
                  className="neo-input px-3 py-2 text-xs font-bold text-halcon-navy"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function NewsletterTab({ subscribers, onRefreshSubscribers, onNotify }) {
  const [composer, setComposer] = useState(BROADCAST_PRESETS[0])
  const [sending, setSending] = useState(false)

  const handleBroadcast = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      const res = await halconApi.broadcastNewsletter(composer)
      onNotify(`Newsletter broadcast queued for ${res.count || 0} active subscriber(s).`)
    } catch (err) {
      onNotify(err.message || 'Broadcast failed.')
    } finally {
      setSending(false)
    }
  }

  const handleDeleteSub = async (id) => {
    try {
      await halconApi.deleteSubscriber(id)
      onRefreshSubscribers()
      onNotify('Subscriber removed.')
    } catch (err) {
      onNotify(err.message || 'Could not remove subscriber.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <form onSubmit={handleBroadcast} className="neo-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-halcon-navy">Newsletter Composer</h2>
            <div className="flex gap-2">
              {BROADCAST_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setComposer(p)}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-halcon-ice text-halcon-blue hover:bg-halcon-blue hover:text-white transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            placeholder="Top Badge"
            value={composer.badge}
            onChange={(e) => setComposer({ ...composer, badge: e.target.value })}
            className="neo-input w-full px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Headline / Email Subject"
            value={composer.subject}
            onChange={(e) => setComposer({ ...composer, subject: e.target.value })}
            className="neo-input w-full px-3.5 py-2 text-sm font-semibold"
          />
          <textarea
            rows={5}
            required
            placeholder="Newsletter message body..."
            value={composer.body}
            onChange={(e) => setComposer({ ...composer, body: e.target.value })}
            className="neo-input w-full px-3.5 py-2 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="CTA Button Label (optional)"
              value={composer.ctaLabel}
              onChange={(e) => setComposer({ ...composer, ctaLabel: e.target.value })}
              className="neo-input px-3 py-2 text-sm"
            />
            <input
              type="url"
              placeholder="CTA URL (optional)"
              value={composer.ctaUrl}
              onChange={(e) => setComposer({ ...composer, ctaUrl: e.target.value })}
              className="neo-input px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="neo-btn w-full bg-halcon-blue hover:bg-halcon-navy text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>{sending ? 'Sending Broadcast...' : `Send Broadcast to All Subscribers (${subscribers.length})`}</span>
          </button>
        </form>

        {/* Live HTML Email Preview */}
        <div className="neo-card p-5 flex flex-col">
          <h3 className="text-sm font-extrabold text-halcon-navy mb-3">Live Email Preview</h3>
          <iframe
            title="Newsletter Preview"
            srcDoc={buildBroadcastPreviewHtml(composer)}
            className="w-full flex-1 min-h-[380px] rounded-xl border-2 border-steel-200 bg-steel-50"
          />
        </div>
      </div>

      {/* Subscriber List */}
      <div className="neo-card p-6">
        <h3 className="text-base font-extrabold text-halcon-navy mb-4">
          Active Subscribers ({subscribers.length})
        </h3>
        {subscribers.length === 0 ? (
          <p className="text-xs text-steel-500">No newsletter subscribers yet.</p>
        ) : (
          <div className="divide-y divide-steel-100">
            {subscribers.map((sub) => (
              <div key={sub.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-steel-900">{sub.email}</p>
                  {sub.name && <p className="text-xs text-steel-500">{sub.name}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteSub(sub.id)}
                  className="p-1.5 rounded text-red-600 hover:bg-red-50"
                  aria-label="Remove subscriber"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function AdminsEmailsTab({ admins, emailLogs, onRefreshAdmins, onRefreshLogs, onNotify }) {
  const [newAdmin, setNewAdmin] = useState({ fullName: '', email: '', role: 'Administrator', password: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [testEmailTo, setTestEmailTo] = useState('')
  const [testTemplate, setTestTemplate] = useState('otp')
  const [busy, setBusy] = useState(false)

  const handleCreateAdmin = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await halconApi.createAdmin(newAdmin)
      setNewAdmin({ fullName: '', email: '', role: 'Administrator', password: '' })
      onRefreshAdmins()
      onNotify('New admin account created and welcome invite dispatched.')
    } catch (err) {
      onNotify(err.message || 'Could not create admin account.')
    } finally {
      setBusy(false)
    }
  }

  const handleDeleteAdmin = async (id) => {
    try {
      await halconApi.deleteAdmin(id)
      onRefreshAdmins()
      onNotify('Admin account removed.')
    } catch (err) {
      onNotify(err.message || 'Could not remove admin.')
    }
  }

  const handleSendTest = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await halconApi.sendTestEmail(testEmailTo.trim(), testTemplate)
      onRefreshLogs()
      onNotify(`Test email (${testTemplate}) processed.`)
    } catch (err) {
      onNotify(err.message || 'Test email failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Admin Accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleCreateAdmin} className="neo-card p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-halcon-navy">Add Admin Account</h2>
          <input
            type="text"
            required
            placeholder="Full Name"
            value={newAdmin.fullName}
            onChange={(e) => setNewAdmin({ ...newAdmin, fullName: e.target.value })}
            className="neo-input w-full px-3.5 py-2.5 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            value={newAdmin.email}
            onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
            className="neo-input w-full px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Role (e.g. Project Director, Operations Admin)"
            value={newAdmin.role}
            onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
            className="neo-input w-full px-3.5 py-2.5 text-sm"
          />
          <div className="neo-password-wrap">
            <input
              type={showPwd ? 'text' : 'password'}
              required
              minLength={8}
              placeholder="Temporary Password (8+ chars)"
              value={newAdmin.password}
              onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
              className="neo-input w-full px-3.5 py-2.5 text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              aria-label={showPwd ? 'Hide password' : 'Show password'}
              className="absolute right-3 text-steel-500 hover:text-halcon-navy"
            >
              {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="neo-btn w-full bg-halcon-blue hover:bg-halcon-navy text-white font-bold text-sm py-2.5 rounded-xl"
          >
            Create Admin &amp; Send Invite
          </button>
        </form>

        <div className="neo-card p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-halcon-navy">Authorized Administrators</h2>
          <div className="space-y-2.5">
            {admins.map((adm) => (
              <div
                key={adm.id}
                className="rounded-xl border-2 border-steel-200 p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-steel-900 truncate">{adm.full_name}</p>
                  <p className="text-xs text-steel-500 truncate">{adm.email}</p>
                  <span
                    className={`inline-flex items-center gap-1 mt-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      Number(adm.bypass_otp) === 1
                        ? 'bg-halcon-navy text-white'
                        : 'bg-halcon-ice text-halcon-blue'
                    }`}
                  >
                    <Shield className="w-3 h-3" />
                    {Number(adm.bypass_otp) === 1 ? 'PRIMARY • OTP BYPASS' : '6-DIGIT OTP (5 MIN)'}
                  </span>
                </div>
                {Number(adm.bypass_otp) !== 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteAdmin(adm.id)}
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50 shrink-0"
                    aria-label="Delete admin"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Email Templates Test & Delivery Log */}
      <div className="neo-card p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-halcon-navy">Email Templates &amp; Delivery Audit Log</h2>
            <p className="text-xs text-steel-500">Test branded transactional emails and monitor recent dispatches.</p>
          </div>
          <form onSubmit={handleSendTest} className="flex flex-wrap gap-2">
            <select
              value={testTemplate}
              onChange={(e) => setTestTemplate(e.target.value)}
              className="neo-input px-3 py-2 text-xs font-bold"
            >
              <option value="otp">6-Digit Admin OTP</option>
              <option value="welcome_admin">Admin Welcome Invite</option>
              <option value="quote_client">Client Consultation Confirmation</option>
              <option value="quote_team">Team New Lead Alert</option>
            </select>
            <input
              type="email"
              required
              placeholder="Test recipient email"
              value={testEmailTo}
              onChange={(e) => setTestEmailTo(e.target.value)}
              className="neo-input px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={busy}
              className="neo-btn bg-halcon-blue text-white text-xs font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send Test</span>
            </button>
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-steel-200 text-steel-500 uppercase">
                <th className="py-2 pr-3">Recipient</th>
                <th className="py-2 pr-3">Template</th>
                <th className="py-2 pr-3">Subject</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-steel-100">
              {emailLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-steel-400">
                    No email delivery records yet.
                  </td>
                </tr>
              ) : (
                emailLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 pr-3 font-semibold text-steel-800">{log.recipient}</td>
                    <td className="py-2.5 pr-3 text-steel-600">{log.template}</td>
                    <td className="py-2.5 pr-3 text-steel-700">{log.subject}</td>
                    <td className="py-2.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-halcon-ice text-halcon-blue font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
