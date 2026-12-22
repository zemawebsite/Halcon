import React, { useState, useEffect, useCallback, useRef } from 'react'
import {
  LayoutDashboard,
  Building2,
  ClipboardList,
  Layers,
  Images,
  Users,
  HelpCircle,
  Inbox,
  Mail,
  ShieldCheck,
  ExternalLink,
  LogOut,
  Bell,
  Download,
  Plus,
  Trash2,
  Edit3,
  ArrowUp,
  ArrowDown,
  Send,
  Eye,
  EyeOff,
  CheckCircle2,
  Upload,
  Search,
} from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'
import { halconApi } from '../lib/api'
import { processUploadedImage, deleteUploadedMediaIfManaged } from '../lib/imageUpload'
import { playHalconDing, primeHalconAudio } from '../lib/notificationSound'
import { buildNewsletterPreviewHtml, buildTemplatePreviewHtml } from './AdminEmailPreviews'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'company', label: 'Company & Hero', icon: Building2 },
  { id: 'competences', label: 'Competences', icon: ClipboardList },
  { id: 'showcase', label: 'Showcase', icon: Layers },
  { id: 'gallery', label: 'Past Projects', icon: Images },
  { id: 'leadership', label: 'Leadership & Offices', icon: Users },
  { id: 'faqs', label: 'Technical FAQs', icon: HelpCircle },
  { id: 'inquiries', label: 'Inquiry Inbox', icon: Inbox },
  { id: 'newsletter', label: 'Newsletter', icon: Mail },
  { id: 'admins', label: 'Admins & Emails', icon: ShieldCheck },
]

const NEWSLETTER_PRESETS = [
  {
    label: 'Project Milestone',
    badge: 'Project Milestone',
    subject: 'HALCON Completes Major Civil & Structural Milestone',
    body: 'We are pleased to share a major engineering delivery milestone achieved by our civil and structural teams.\n\nOur engineers remain committed to durable infrastructure, rigorous safety standards, and timely project execution across Nigeria.',
    ctaLabel: 'View Executed Works',
    ctaUrl: 'https://zemawebsite.github.io/Halcon/#projects',
  },
  {
    label: 'EPC Capabilities',
    badge: 'Engineering Dispatch',
    subject: 'Turnkey EPC, Marine & Industrial Services — Now Booking Q1/Q2 Assessments',
    body: 'HALCON Engineering Associates Limited is accepting new technical briefs for roads, bridges, deep piling, shoreline protection, structural steel fabrication, and oil & gas drilling infrastructure.\n\nSchedule a consultation with our Enugu engineering desk today.',
    ctaLabel: 'Request a Proposal',
    ctaUrl: 'https://zemawebsite.github.io/Halcon/#contact',
  },
]

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i)
  return outputArray
}

export default function AdminDashboard({
  adminUser,
  onSignOut,
  deferredPrompt,
  onClearInstallPrompt,
}) {
  const { content, updateContent, syncStatus } = useSiteContent()
  const [activeTab, setActiveTab] = useState('overview')
  const [toast, setToast] = useState('')

  // Live API data
  const [inquiries, setInquiries] = useState([])
  const [subscribers, setSubscribers] = useState([])
  const [admins, setAdmins] = useState([])
  const [emailLogs, setEmailLogs] = useState([])
  const [vapidPublicKey, setVapidPublicKey] = useState('')
  const [pushStatus, setPushStatus] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'default',
  )
  const [isAppInstalled, setIsAppInstalled] = useState(() => {
    try {
      const standalone =
        window.matchMedia?.('(display-mode: standalone)')?.matches ||
        window.navigator?.standalone === true
      return standalone || localStorage.getItem('halcon_pwa_installed') === '1'
    } catch {
      return false
    }
  })

  // Track seen IDs so live polling triggers the unique HALCON "ding" only for truly new arrivals
  const initializedRef = useRef(false)
  const seenInquiryIdsRef = useRef(new Set())
  const seenSubIdsRef = useRef(new Set())

  // Local form states
  const [newCompTitle, setNewCompTitle] = useState('')
  const [newCompCat, setNewCompCat] = useState('civil')

  const [editingShowcaseId, setEditingShowcaseId] = useState(null)
  const [newShowcase, setNewShowcase] = useState({
    title: '',
    tag: 'Infrastructure',
    location: '',
    subtitle: '',
    image: 'https://halcon-api.rojel-nigeria.workers.dev/media/unn-admin-remodelled.jpg',
    filterKey: 'civil',
  })

  const [gallerySearch, setGallerySearch] = useState('')
  const [editingGalleryId, setEditingGalleryId] = useState(null)
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'Civil & Bridges',
    location: '',
    description: '',
    image: 'https://halcon-api.rojel-nigeria.workers.dev/media/hero-bridge.jpg',
  })

  const [newOffice, setNewOffice] = useState({
    name: '',
    address: '',
    phone: '',
    hours: 'Mon – Fri: 8:00 AM – 5:00 PM (WAT)',
    theme: 'light',
  })

  const [newFaq, setNewFaq] = useState({ question: '', answer: '' })
  const [editingFaqId, setEditingFaqId] = useState(null)

  const [newsletter, setNewsletter] = useState(NEWSLETTER_PRESETS[0])
  const [sendingBroadcast, setSendingBroadcast] = useState(false)

  const [newAdmin, setNewAdmin] = useState({
    fullName: '',
    email: '',
    role: 'Project Administrator',
    password: '',
  })
  const [showNewAdminPass, setShowNewAdminPass] = useState(false)
  const [previewTemplate, setPreviewTemplate] = useState('otp')
  const [testEmailTo, setTestEmailTo] = useState(adminUser?.email || '')

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3400)
  }, [])

  const loadBackendData = useCallback(async (isPoll = false) => {
    try {
      const [health, inq, subs, adm, logs] = await Promise.all([
        halconApi.getHealth().catch(() => ({})),
        halconApi.getInquiries().catch(() => ({ inquiries: [] })),
        halconApi.getSubscribers().catch(() => ({ subscribers: [] })),
        halconApi.getAdmins().catch(() => ({ admins: [] })),
        halconApi.getEmailLogs().catch(() => ({ logs: [] })),
      ])
      if (health?.vapidPublicKey) setVapidPublicKey(health.vapidPublicKey)
      const nextInquiries = inq.inquiries || []
      const nextSubs = subs.subscribers || []

      if (initializedRef.current && isPoll) {
        const freshInquiries = nextInquiries.filter((x) => !seenInquiryIdsRef.current.has(x.id))
        const freshSubs = nextSubs.filter((x) => !seenSubIdsRef.current.has(x.id))
        if (freshInquiries.length > 0) {
          playHalconDing()
          const latest = freshInquiries[0]
          showToast(`New Request: ${latest.client_name} (${latest.discipline})`)
        } else if (freshSubs.length > 0) {
          playHalconDing()
          const latestSub = freshSubs[0]
          showToast(`New Newsletter Subscriber: ${latestSub.email}`)
        }
      }

      nextInquiries.forEach((x) => seenInquiryIdsRef.current.add(x.id))
      nextSubs.forEach((x) => seenSubIdsRef.current.add(x.id))
      initializedRef.current = true

      setInquiries(nextInquiries)
      setSubscribers(nextSubs)
      setAdmins(adm.admins || [])
      setEmailLogs(logs.logs || [])
    } catch {
      // graceful offline tolerance
    }
  }, [showToast])

  useEffect(() => {
    loadBackendData(false)

    // Poll every 15s for real-time incoming consultations & newsletter signups
    const pollInterval = setInterval(() => loadBackendData(true), 15000)

    // Listen for PWA installation event to auto-hide setup banner
    const onAppInstalled = () => {
      setIsAppInstalled(true)
      try {
        localStorage.setItem('halcon_pwa_installed', '1')
      } catch {}
    }
    window.addEventListener('appinstalled', onAppInstalled)

    // Prime Web Audio on first click so the HALCON "ding" plays reliably
    const onFirstPointer = () => primeHalconAudio()
    window.addEventListener('pointerdown', onFirstPointer, { once: true })

    // Listen for push messages forwarded by Service Worker to play unique HALCON "ding"
    const onSwMessage = (event) => {
      if (event.data?.type === 'HALCON_PUSH_RECEIVED') {
        playHalconDing()
        showToast(event.data.payload?.body || 'New HALCON notification received.')
        loadBackendData(false)
      }
    }
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', onSwMessage)
    }

    return () => {
      clearInterval(pollInterval)
      window.removeEventListener('appinstalled', onAppInstalled)
      window.removeEventListener('pointerdown', onFirstPointer)
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', onSwMessage)
      }
    }
  }, [loadBackendData, showToast])

  // PWA Install
  const handleInstallApp = async () => {
    primeHalconAudio()
    if (!deferredPrompt) {
      // If user already installed or browser uses manual menu, mark after confirmation
      showToast('Use your browser menu → "Add to Home Screen" or "Install App".')
      return
    }
    deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    if (choice?.outcome === 'accepted') {
      setIsAppInstalled(true)
      try {
        localStorage.setItem('halcon_pwa_installed', '1')
      } catch {}
      showToast('HALCON Admin App installed!')
    }
    onClearInstallPrompt()
  }

  // Enable Push Notifications
  const handleEnablePush = async () => {
    primeHalconAudio()
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
      showToast('Push notifications are not supported on this browser.')
      return
    }
    try {
      const permission = await Notification.requestPermission()
      setPushStatus(permission)
      if (permission !== 'granted') {
        showToast('Notification permission was declined.')
        return
      }
      const reg = await navigator.serviceWorker.ready
      if (vapidPublicKey && 'pushManager' in reg) {
        const sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
        })
        await halconApi.subscribePush(sub.toJSON())
      }
      playHalconDing()
      showToast('Background alerts & HALCON ding sound enabled on this device.')
    } catch (err) {
      showToast(err.message || 'Could not enable background alerts.')
    }
  }

  // Photo upload helper (optimizes & uploads to Edge Media CDN)
  const handlePhotoFile = async (file, onDone) => {
    try {
      showToast('Optimizing and uploading photo...')
      const uploadedUrl = await processUploadedImage(file)
      onDone(uploadedUrl)
      showToast('Photo uploaded and saved live.')
    } catch (err) {
      showToast(err.message || 'Could not process image.')
    }
  }

  // Competences handlers
  const addCompetence = (e) => {
    e.preventDefault()
    if (!newCompTitle.trim()) return
    updateContent((prev) => {
      const nextList = [
        ...prev.competences,
        { number: prev.competences.length + 1, title: newCompTitle.trim(), category: newCompCat },
      ]
      return { ...prev, competences: nextList }
    })
    setNewCompTitle('')
    showToast('Competence added and synced.')
  }

  const deleteCompetence = (idx) => {
    updateContent((prev) => {
      const filtered = prev.competences
        .filter((_, i) => i !== idx)
        .map((item, i) => ({ ...item, number: i + 1 }))
      return { ...prev, competences: filtered }
    })
    showToast('Competence removed and list renumbered.')
  }

  // Showcase handlers
  const addShowcaseCard = (e) => {
    e.preventDefault()
    if (!newShowcase.title.trim()) return
    updateContent((prev) => ({
      ...prev,
      featuredCategories: [
        ...prev.featuredCategories,
        { ...newShowcase, id: `cat-${Date.now()}` },
      ],
    }))
    setNewShowcase({
      title: '',
      tag: 'Infrastructure',
      location: '',
      subtitle: '',
      image: './images/cat-civil-roads.jpg',
      filterKey: 'civil',
    })
    showToast('Showcase card added.')
  }

  // Gallery handlers
  const addGalleryProject = (e) => {
    e.preventDefault()
    if (!newProject.title.trim()) return
    updateContent((prev) => ({
      ...prev,
      pastProjects: [{ ...newProject, id: `proj-${Date.now()}` }, ...(prev.pastProjects || [])],
    }))
    setNewProject({
      title: '',
      category: 'Civil & Bridges',
      location: '',
      description: '',
      image: './images/hero-bridge.jpg',
    })
    showToast('Project added to Past Projects Gallery.')
  }

  // FAQ handlers
  const addFaqItem = (e) => {
    e.preventDefault()
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return
    updateContent((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        { id: Date.now(), question: newFaq.question.trim(), answer: newFaq.answer.trim(), defaultOpen: false },
      ],
    }))
    setNewFaq({ question: '', answer: '' })
    showToast('FAQ added.')
  }

  const moveFaq = (idx, dir) => {
    updateContent((prev) => {
      const arr = [...prev.faqs]
      const target = idx + dir
      if (target < 0 || target >= arr.length) return prev
      ;[arr[idx], arr[target]] = [arr[target], arr[idx]]
      return { ...prev, faqs: arr }
    })
  }

  // Inquiry status update
  const handleStatusChange = async (id, status) => {
    setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)))
    try {
      await halconApi.updateInquiryStatus(id, status)
      showToast(`Inquiry updated to "${status}". Client notification triggered.`)
    } catch (err) {
      showToast(err.message || 'Could not update inquiry status.')
    }
  }

  // Newsletter broadcast
  const handleSendBroadcast = async (e) => {
    e.preventDefault()
    if (!newsletter.subject.trim() || !newsletter.body.trim()) return
    setSendingBroadcast(true)
    try {
      const res = await halconApi.broadcastNewsletter(newsletter)
      showToast(`Broadcast dispatched to ${res.count || 0} subscriber(s).`)
      loadBackendData()
    } catch (err) {
      showToast(err.message || 'Broadcast failed.')
    } finally {
      setSendingBroadcast(false)
    }
  }

  // Admin accounts
  const handleCreateAdmin = async (e) => {
    e.preventDefault()
    try {
      await halconApi.createAdmin(newAdmin)
      setNewAdmin({ fullName: '', email: '', role: 'Project Administrator', password: '' })
      showToast('Admin account created & welcome invitation dispatched.')
      loadBackendData()
    } catch (err) {
      showToast(err.message || 'Could not create admin account.')
    }
  }

  const handleDeleteAdmin = async (id) => {
    try {
      await halconApi.deleteAdmin(id)
      showToast('Admin account removed.')
      loadBackendData()
    } catch (err) {
      showToast(err.message || 'Could not remove admin account.')
    }
  }

  const handleTestEmail = async () => {
    if (!testEmailTo.trim()) return
    try {
      const res = await halconApi.sendTestEmail(testEmailTo.trim(), previewTemplate)
      showToast(res.sent ? `Test email sent to ${testEmailTo}.` : `Test email logged (${res.status || 'Queued'}).`)
      loadBackendData()
    } catch (err) {
      showToast(err.message || 'Could not send test email.')
    }
  }

  const filteredGallery = (content.pastProjects || []).filter((p) => {
    const q = gallerySearch.trim().toLowerCase()
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.location || '').toLowerCase().includes(q)
    )
  })

  return (
    <div className="admin-shell">
      {/* Desktop Sidebar / Mobile Sticky Top Header */}
      <aside className="bg-halcon-deep text-white border-b-4 lg:border-b-0 lg:border-r-4 border-halcon-navy sticky top-0 z-30 lg:h-screen lg:flex lg:flex-col">
        {/* Top Brand Row */}
        <div className="px-4 py-3.5 lg:p-5 flex items-center justify-between gap-3 border-b border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="../halcon-logo.png"
              alt="HALCON"
              className="h-8 lg:h-9 w-auto rounded object-contain shrink-0"
            />
            <div className="hidden sm:block lg:block min-w-0">
              <p className="text-xs font-extrabold tracking-wider uppercase truncate">Admin Portal</p>
              <p className="text-[10px] text-steel-300 truncate">{adminUser?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="../"
              className="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-bold text-white inline-flex items-center gap-1"
            >
              <span>Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={onSignOut}
              className="px-3 py-1.5 rounded-lg bg-halcon-blue text-xs font-bold text-white inline-flex items-center gap-1"
            >
              <LogOut className="w-3 h-3" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs (Vertical on Desktop, Single-Row Scrollable Pills on Mobile) */}
        <nav className="admin-tab-strip px-3 py-2.5 lg:p-3 lg:flex-1 lg:overflow-y-auto flex lg:flex-col gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-white text-halcon-navy shadow-[0_3px_0_#13489C]'
                    : 'text-steel-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
                {tab.id === 'inquiries' && inquiries.filter((i) => i.status === 'New').length > 0 && (
                  <span className="ml-auto px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-halcon-blue text-white">
                    {inquiries.filter((i) => i.status === 'New').length}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Desktop Footer Actions */}
        <div className="hidden lg:flex flex-col gap-2 p-4 border-t border-white/10">
          <a
            href="../"
            target="_blank"
            rel="noreferrer"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white flex items-center justify-center gap-2 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Public Website</span>
          </a>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full px-3.5 py-2.5 rounded-xl bg-halcon-blue hover:bg-halcon-light text-xs font-bold text-white flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
        {/* Top Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-halcon-navy">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h1>
            <p className="text-xs text-steel-600 mt-0.5">
              HALCON Engineering Associates Limited • Management Console
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-halcon-navy text-xs font-bold text-halcon-navy">
            <span
              className={`w-2 h-2 rounded-full ${
                syncStatus === 'saving' ? 'bg-halcon-blue animate-pulse' : 'bg-emerald-500'
              }`}
            />
            <span>{syncStatus === 'saving' ? 'Saving Changes...' : 'Live Synced'}</span>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="mb-5 neo-card bg-halcon-navy text-white px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-steel-200 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Smart Auto-Hide Install Admin App & Background Alerts Card */}
            {!(isAppInstalled && pushStatus === 'granted') && (
              <div className="neo-card p-5 sm:p-6 bg-halcon-ice/60">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="inline-block px-3 py-0.5 rounded-full bg-halcon-navy text-white text-[10px] font-extrabold uppercase tracking-wider mb-2">
                      Mobile &amp; Desktop App
                    </span>
                    <h2 className="text-lg font-extrabold text-halcon-navy">
                      Install HALCON Admin App &amp; Background Alerts
                    </h2>
                    <p className="text-xs text-steel-600 mt-1 max-w-xl">
                      Install this portal on your device and enable alerts to receive instant
                      notifications with the HALCON bell ding whenever a client books a
                      consultation or subscribes. This box hides automatically once both are active.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {!isAppInstalled && (
                      <button
                        type="button"
                        onClick={handleInstallApp}
                        className="neo-btn bg-halcon-navy text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Install Admin App</span>
                      </button>
                    )}
                    {pushStatus !== 'granted' ? (
                      <button
                        type="button"
                        onClick={handleEnablePush}
                        className="neo-btn bg-halcon-blue text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-2"
                      >
                        <Bell className="w-4 h-4" />
                        <span>Enable Alerts</span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-emerald-800 text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Alerts Enabled</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 4 KPI Stat Tiles (2x2 Grid on Mobile) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="neo-card p-5">
                <p className="text-xs font-bold uppercase text-steel-500">Project Inquiries</p>
                <p className="text-3xl font-extrabold text-halcon-navy mt-1">{inquiries.length}</p>
                <p className="text-[11px] text-halcon-blue font-semibold mt-1">
                  {inquiries.filter((i) => i.status === 'New').length} new awaiting review
                </p>
              </div>
              <div className="neo-card p-5">
                <p className="text-xs font-bold uppercase text-steel-500">Core Competences</p>
                <p className="text-3xl font-extrabold text-halcon-navy mt-1">
                  {content.competences.length}
                </p>
                <p className="text-[11px] text-steel-500 mt-1">Active on landing page</p>
              </div>
              <div className="neo-card p-5">
                <p className="text-xs font-bold uppercase text-steel-500">Past Projects</p>
                <p className="text-3xl font-extrabold text-halcon-navy mt-1">
                  {(content.pastProjects || []).length}
                </p>
                <p className="text-[11px] text-steel-500 mt-1">Archived portfolio items</p>
              </div>
              <div className="neo-card p-5">
                <p className="text-xs font-bold uppercase text-steel-500">Subscribers</p>
                <p className="text-3xl font-extrabold text-halcon-navy mt-1">{subscribers.length}</p>
                <p className="text-[11px] text-steel-500 mt-1">Active newsletter audience</p>
              </div>
            </div>

            {/* Quick Action Shortcuts */}
            <div className="neo-card p-5 sm:p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-halcon-navy mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { label: 'Review Inquiry Inbox', tab: 'inquiries' },
                  { label: 'Upload Past Project Photo', tab: 'gallery' },
                  { label: 'Send Newsletter Broadcast', tab: 'newsletter' },
                  { label: 'Manage Admin Accounts', tab: 'admins' },
                ].map((act) => (
                  <button
                    key={act.label}
                    type="button"
                    onClick={() => setActiveTab(act.tab)}
                    className="neo-btn bg-white hover:bg-halcon-ice text-halcon-navy text-xs font-bold px-4 py-3 rounded-xl text-left"
                  >
                    {act.label} &rarr;
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMPANY & HERO */}
        {activeTab === 'company' && (
          <div className="space-y-6">
            <div className="neo-card p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold text-halcon-navy">Company Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Full Company Name</label>
                  <input
                    type="text"
                    value={content.company.fullName}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, company: { ...p.company, fullName: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={content.company.tagline}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, company: { ...p.company, tagline: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Primary Phone</label>
                  <input
                    type="text"
                    value={content.company.phone}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, company: { ...p.company, phone: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Official Email</label>
                  <input
                    type="email"
                    value={content.company.email || ''}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, company: { ...p.company, email: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Secondary Email</label>
                  <input
                    type="email"
                    value={content.company.secondaryEmail || ''}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        company: { ...p.company, secondaryEmail: e.target.value },
                      }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Area of Specialization</label>
                  <input
                    type="text"
                    value={content.company.specialization || ''}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        company: { ...p.company, specialization: e.target.value },
                      }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-steel-700 mb-1">Head Office Address</label>
                  <input
                    type="text"
                    value={content.company.address}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, company: { ...p.company, address: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="neo-card p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold text-halcon-navy">Hero Section</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-steel-700 mb-1">Hero Eyebrow Pill</label>
                  <input
                    type="text"
                    value={content.hero.eyebrow}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, hero: { ...p.hero, eyebrow: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Main Headline</label>
                  <input
                    type="text"
                    value={content.hero.headline}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, hero: { ...p.hero, headline: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">Headline Accent</label>
                  <input
                    type="text"
                    value={content.hero.headlineAccent}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, hero: { ...p.hero, headlineAccent: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-steel-700 mb-1">Hero Subtitle</label>
                  <textarea
                    rows={3}
                    value={content.hero.subtitle}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, hero: { ...p.hero, subtitle: e.target.value } }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Live Vision, Mission & Core Values Editor */}
            <div className="neo-card p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold text-halcon-navy">
                Vision, Mission &amp; Core Values (Live Front-End Write-Ups)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(content.identityCards || []).map((card) => (
                  <div key={card.id} className="p-4 rounded-xl bg-steel-50 border border-steel-200 space-y-2.5">
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          identityCards: p.identityCards.map((c) =>
                            c.id === card.id ? { ...c, title: e.target.value } : c,
                          ),
                        }))
                      }
                      className="neo-input w-full px-3 py-1.5 text-xs font-bold"
                    />
                    {card.description !== undefined && (
                      <textarea
                        rows={4}
                        value={card.description}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            identityCards: p.identityCards.map((c) =>
                              c.id === card.id ? { ...c, description: e.target.value } : c,
                            ),
                          }))
                        }
                        className="neo-input w-full px-3 py-2 text-xs"
                      />
                    )}
                    {card.bullets && (
                      <textarea
                        rows={4}
                        value={card.bullets.join('\n')}
                        onChange={(e) =>
                          updateContent((p) => ({
                            ...p,
                            identityCards: p.identityCards.map((c) =>
                              c.id === card.id
                                ? {
                                    ...c,
                                    bullets: e.target.value.split('\n').filter((b) => b.trim().length > 0),
                                  }
                                : c,
                            ),
                          }))
                        }
                        placeholder="One value per line"
                        className="neo-input w-full px-3 py-2 text-xs"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Live Value Proposition Strip Editor */}
            <div className="neo-card p-5 sm:p-6 space-y-3">
              <h2 className="text-base font-extrabold text-halcon-navy">
                Value Proposition Strip (5 Highlights)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {(content.valuePropositions || []).map((vp) => (
                  <input
                    key={vp.id}
                    type="text"
                    value={vp.label}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        valuePropositions: p.valuePropositions.map((item) =>
                          item.id === vp.id ? { ...item, label: e.target.value } : item,
                        ),
                      }))
                    }
                    className="neo-input px-3 py-2 text-xs font-semibold"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: COMPETENCES / SERVICES */}
        {activeTab === 'competences' && (
          <div className="space-y-6">
            <form onSubmit={addCompetence} className="neo-card p-5 flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={newCompTitle}
                onChange={(e) => setNewCompTitle(e.target.value)}
                placeholder="Add new engineering competence or service..."
                className="neo-input flex-1 px-3.5 py-2.5 text-sm"
              />
              <select
                value={newCompCat}
                onChange={(e) => setNewCompCat(e.target.value)}
                className="neo-input px-3.5 py-2.5 text-sm"
              >
                <option value="civil">Civil, Roads &amp; Bridges</option>
                <option value="marine">Marine, Foundations &amp; Oil/Gas</option>
                <option value="epc">Buildings, Steel &amp; EPC</option>
              </select>
              <button
                type="submit"
                className="neo-btn bg-halcon-blue text-white text-xs font-bold px-5 py-2.5 rounded-xl inline-flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </form>

            <div className="neo-card p-5 space-y-2.5">
              {content.competences.map((item, idx) => (
                <div
                  key={`${item.number}-${idx}`}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-steel-50 border border-steel-200"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-halcon-navy text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-steel-900">{item.title}</p>
                      <span className="text-[11px] uppercase font-bold text-halcon-blue">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCompetence(idx)}
                    aria-label="Delete competence"
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PROJECTS SHOWCASE */}
        {activeTab === 'showcase' && (
          <div className="space-y-6">
            <div className="neo-card p-5 space-y-3">
              <h2 className="text-base font-extrabold text-halcon-navy">Section Heading &amp; Intro</h2>
              <input
                type="text"
                value={content.showcaseSection.heading}
                onChange={(e) =>
                  updateContent((p) => ({
                    ...p,
                    showcaseSection: { ...p.showcaseSection, heading: e.target.value },
                  }))
                }
                className="neo-input w-full px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={2}
                value={content.showcaseSection.subtitle}
                onChange={(e) =>
                  updateContent((p) => ({
                    ...p,
                    showcaseSection: { ...p.showcaseSection, subtitle: e.target.value },
                  }))
                }
                className="neo-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="neo-card p-5 space-y-3">
              <h2 className="text-base font-extrabold text-halcon-navy">
                EPC Showcase Banner Write-Up
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={content.showcaseBanner?.badge || ''}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      showcaseBanner: { ...p.showcaseBanner, badge: e.target.value },
                    }))
                  }
                  placeholder="Top Badge"
                  className="neo-input px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  value={content.showcaseBanner?.ctaLabel || ''}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      showcaseBanner: { ...p.showcaseBanner, ctaLabel: e.target.value },
                    }))
                  }
                  placeholder="Button Label"
                  className="neo-input px-3.5 py-2 text-sm"
                />
              </div>
              <input
                type="text"
                value={content.showcaseBanner?.heading || ''}
                onChange={(e) =>
                  updateContent((p) => ({
                    ...p,
                    showcaseBanner: { ...p.showcaseBanner, heading: e.target.value },
                  }))
                }
                placeholder="Banner Headline"
                className="neo-input w-full px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={content.showcaseBanner?.subtitle || ''}
                onChange={(e) =>
                  updateContent((p) => ({
                    ...p,
                    showcaseBanner: { ...p.showcaseBanner, subtitle: e.target.value },
                  }))
                }
                placeholder="Banner Description"
                className="neo-input w-full px-3.5 py-2 text-sm"
              />
            </div>

            <form onSubmit={addShowcaseCard} className="neo-card p-5 space-y-4">
              <h3 className="text-sm font-extrabold text-halcon-navy">Add Featured Showcase Card</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Card Title"
                  value={newShowcase.title}
                  onChange={(e) => setNewShowcase({ ...newShowcase, title: e.target.value })}
                  className="neo-input px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Tag (e.g. Infrastructure)"
                  value={newShowcase.tag}
                  onChange={(e) => setNewShowcase({ ...newShowcase, tag: e.target.value })}
                  className="neo-input px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={newShowcase.location}
                  onChange={(e) => setNewShowcase({ ...newShowcase, location: e.target.value })}
                  className="neo-input px-3.5 py-2 text-sm"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Photo URL or upload"
                    value={newShowcase.image}
                    onChange={(e) => setNewShowcase({ ...newShowcase, image: e.target.value })}
                    className="neo-input flex-1 px-3 py-2 text-sm"
                  />
                  <label className="neo-btn bg-halcon-ice text-halcon-navy text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center gap-1 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        e.target.files?.[0] &&
                        handlePhotoFile(e.target.files[0], (img) =>
                          setNewShowcase((s) => ({ ...s, image: img })),
                        )
                      }
                    />
                  </label>
                </div>
              </div>
              <textarea
                rows={2}
                placeholder="Short write-up..."
                value={newShowcase.subtitle}
                onChange={(e) => setNewShowcase({ ...newShowcase, subtitle: e.target.value })}
                className="neo-input w-full px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="neo-btn bg-halcon-blue text-white text-xs font-bold px-5 py-2.5 rounded-xl"
              >
                + Add Showcase Card
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {content.featuredCategories.map((card) => {
                const isEditing = editingShowcaseId === card.id
                return (
                  <div key={card.id} className="neo-card overflow-hidden flex flex-col">
                    <img src={card.image} alt={card.title} className="h-44 w-full object-cover" />
                    <div className="p-4 flex-1 flex flex-col gap-2">
                      {isEditing ? (
                        <>
                          <input
                            type="text"
                            value={card.title}
                            onChange={(e) =>
                              updateContent((p) => ({
                                ...p,
                                featuredCategories: p.featuredCategories.map((c) =>
                                  c.id === card.id ? { ...c, title: e.target.value } : c,
                                ),
                              }))
                            }
                            className="neo-input px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            value={card.location || ''}
                            placeholder="Location"
                            onChange={(e) =>
                              updateContent((p) => ({
                                ...p,
                                featuredCategories: p.featuredCategories.map((c) =>
                                  c.id === card.id ? { ...c, location: e.target.value } : c,
                                ),
                              }))
                            }
                            className="neo-input px-2.5 py-1.5 text-xs"
                          />
                          <textarea
                            rows={2}
                            value={card.subtitle}
                            onChange={(e) =>
                              updateContent((p) => ({
                                ...p,
                                featuredCategories: p.featuredCategories.map((c) =>
                                  c.id === card.id ? { ...c, subtitle: e.target.value } : c,
                                ),
                              }))
                            }
                            className="neo-input px-2.5 py-1.5 text-xs"
                          />
                          <label className="neo-btn bg-halcon-ice text-halcon-navy text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center justify-center gap-1 cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Replace Photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                e.target.files?.[0] &&
                                handlePhotoFile(e.target.files[0], (img) =>
                                  updateContent((p) => ({
                                    ...p,
                                    featuredCategories: p.featuredCategories.map((c) =>
                                      c.id === card.id ? { ...c, image: img } : c,
                                    ),
                                  })),
                                )
                              }
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => setEditingShowcaseId(null)}
                            className="neo-btn bg-halcon-navy text-white text-xs font-bold py-1.5 rounded-lg"
                          >
                            Done Editing
                          </button>
                        </>
                      ) : (
                        <>
                          <h4 className="text-sm font-extrabold text-halcon-navy">{card.title}</h4>
                          <p className="text-xs text-steel-600 flex-1">{card.subtitle}</p>
                          <div className="flex items-center gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => setEditingShowcaseId(card.id)}
                              className="neo-btn flex-1 bg-white text-halcon-navy text-xs font-bold py-1.5 rounded-lg inline-flex items-center justify-center gap-1"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((p) => ({
                                  ...p,
                                  featuredCategories: p.featuredCategories.filter(
                                    (c) => c.id !== card.id,
                                  ),
                                }))
                              }
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* TAB 5: PAST PROJECTS GALLERY */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <form onSubmit={addGalleryProject} className="neo-card p-5 space-y-4">
              <h2 className="text-base font-extrabold text-halcon-navy">Add Past Project Photo</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Project Title"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  className="neo-input px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Category (e.g. Civil & Bridges)"
                  value={newProject.category}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                  className="neo-input px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={newProject.location}
                  onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                  className="neo-input px-3.5 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Photo URL or upload from device"
                  value={newProject.image}
                  onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                  className="neo-input flex-1 px-3.5 py-2 text-sm"
                />
                <label className="neo-btn bg-halcon-ice text-halcon-navy text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      e.target.files?.[0] &&
                      handlePhotoFile(e.target.files[0], (img) =>
                        setNewProject((p) => ({ ...p, image: img })),
                      )
                    }
                  />
                </label>
              </div>
              <textarea
                rows={2}
                placeholder="Project write-up / engineering summary..."
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="neo-input w-full px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="neo-btn bg-halcon-blue text-white text-xs font-bold px-5 py-2.5 rounded-xl"
              >
                + Publish to Portfolio Archive
              </button>
            </form>

            <div className="relative max-w-sm">
              <Search className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                placeholder="Search archived projects..."
                className="neo-input w-full pl-10 pr-4 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGallery.map((proj) => {
                const isEditing = editingGalleryId === proj.id
                return (
                  <div key={proj.id} className="neo-card overflow-hidden flex flex-col">
                    <img src={proj.image} alt={proj.title} className="h-44 w-full object-cover" />
                    <div className="p-4 flex-1 flex flex-col gap-2">
                      {isEditing ? (
                        <>
                          <input
                            type="text"
                            value={proj.title}
                            placeholder="Project Title"
                            onChange={(e) =>
                              updateContent((p) => ({
                                ...p,
                                pastProjects: p.pastProjects.map((x) =>
                                  x.id === proj.id ? { ...x, title: e.target.value } : x,
                                ),
                              }))
                            }
                            className="neo-input px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            value={proj.category || ''}
                            placeholder="Category"
                            onChange={(e) =>
                              updateContent((p) => ({
                                ...p,
                                pastProjects: p.pastProjects.map((x) =>
                                  x.id === proj.id ? { ...x, category: e.target.value } : x,
                                ),
                              }))
                            }
                            className="neo-input px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            value={proj.location}
                            placeholder="Location"
                            onChange={(e) =>
                              updateContent((p) => ({
                                ...p,
                                pastProjects: p.pastProjects.map((x) =>
                                  x.id === proj.id ? { ...x, location: e.target.value } : x,
                                ),
                              }))
                            }
                            className="neo-input px-2.5 py-1.5 text-xs"
                          />
                          <textarea
                            rows={3}
                            value={proj.description}
                            placeholder="Project Write-Up"
                            onChange={(e) =>
                              updateContent((p) => ({
                                ...p,
                                pastProjects: p.pastProjects.map((x) =>
                                  x.id === proj.id ? { ...x, description: e.target.value } : x,
                                ),
                              }))
                            }
                            className="neo-input px-2.5 py-1.5 text-xs"
                          />
                          <label className="neo-btn bg-halcon-ice text-halcon-navy text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center justify-center gap-1 cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Replace Photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                e.target.files?.[0] &&
                                handlePhotoFile(e.target.files[0], (imgUrl) => {
                                  deleteUploadedMediaIfManaged(proj.image)
                                  updateContent((p) => ({
                                    ...p,
                                    pastProjects: p.pastProjects.map((x) =>
                                      x.id === proj.id ? { ...x, image: imgUrl } : x,
                                    ),
                                  }))
                                })
                              }
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => setEditingGalleryId(null)}
                            className="neo-btn bg-halcon-navy text-white text-xs font-bold py-1.5 rounded-lg"
                          >
                            Done Editing
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="text-[11px] font-bold text-halcon-blue uppercase">
                            {proj.category} • {proj.location}
                          </span>
                          <h4 className="text-sm font-extrabold text-halcon-navy">{proj.title}</h4>
                          <p className="text-xs text-steel-600 flex-1">{proj.description}</p>
                          <div className="flex items-center gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => setEditingGalleryId(proj.id)}
                              className="neo-btn flex-1 bg-white text-halcon-navy text-xs font-bold py-1.5 rounded-lg"
                            >
                              Edit Photo &amp; Write-Up
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                deleteUploadedMediaIfManaged(proj.image)
                                updateContent((p) => ({
                                  ...p,
                                  pastProjects: p.pastProjects.filter((x) => x.id !== proj.id),
                                }))
                                showToast('Project and image removed.')
                              }}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* TAB 6: LEADERSHIP & OFFICES */}
        {activeTab === 'leadership' && (
          <div className="space-y-6">
            <div className="neo-card p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold text-halcon-navy">Executive Leadership</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">
                    Chairman / CEO
                  </label>
                  <input
                    type="text"
                    value={content.company.chairman || ''}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        company: { ...p.company, chairman: e.target.value },
                      }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-steel-700 mb-1">
                    Managing Director
                  </label>
                  <input
                    type="text"
                    value={content.company.managingDirector}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        company: { ...p.company, managingDirector: e.target.value },
                      }))
                    }
                    className="neo-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Live Chairman's Message & Heritage Story Editor */}
            <div className="neo-card p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-extrabold text-halcon-navy">
                Chairman’s Message &amp; Company Story (Live Front-End Write-Up)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={content.story?.eyebrow || ''}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      story: { ...p.story, eyebrow: e.target.value },
                    }))
                  }
                  placeholder="Section Eyebrow"
                  className="neo-input px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  value={content.story?.heading || ''}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      story: { ...p.story, heading: e.target.value },
                    }))
                  }
                  placeholder="Story Headline"
                  className="neo-input px-3.5 py-2 text-sm"
                />
              </div>
              <div className="space-y-3">
                {(content.story?.paragraphs || []).map((para, idx) => (
                  <div key={idx}>
                    <label className="block text-[11px] font-bold text-steel-500 mb-1">
                      Paragraph {idx + 1}
                    </label>
                    <textarea
                      rows={3}
                      value={para}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          story: {
                            ...p.story,
                            paragraphs: p.story.paragraphs.map((item, i) =>
                              i === idx ? e.target.value : item,
                            ),
                          },
                        }))
                      }
                      className="neo-input w-full px-3.5 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="neo-card p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-halcon-navy">Offices &amp; Hubs</h2>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-steel-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(content.showRegionalOffices)}
                    onChange={(e) =>
                      updateContent((p) => ({ ...p, showRegionalOffices: e.target.checked }))
                    }
                  />
                  <span>Show Regional Hubs</span>
                </label>
              </div>

              {(content.offices || []).map((office) => (
                <div
                  key={office.id}
                  className={`p-4 rounded-xl border-2 border-halcon-navy space-y-2.5 ${
                    office.theme === 'dark' ? 'bg-halcon-navy text-white' : 'bg-white text-steel-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      {office.isHeadOffice ? 'Head Office' : 'Regional Office'}
                    </span>
                    {!office.isHeadOffice && (
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            offices: p.offices.map((o) =>
                              o.id === office.id
                                ? { ...o, theme: o.theme === 'dark' ? 'light' : 'dark' }
                                : o,
                            ),
                          }))
                        }
                        className="px-2.5 py-1 rounded-lg bg-halcon-blue text-white text-[11px] font-bold"
                      >
                        Switch to {office.theme === 'dark' ? 'White' : 'Navy'} Card
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={office.name}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        offices: p.offices.map((o) =>
                          o.id === office.id ? { ...o, name: e.target.value } : o,
                        ),
                      }))
                    }
                    className="neo-input w-full px-3 py-2 text-sm text-steel-900"
                  />
                  <input
                    type="text"
                    value={office.address}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        offices: p.offices.map((o) =>
                          o.id === office.id ? { ...o, address: e.target.value } : o,
                        ),
                      }))
                    }
                    className="neo-input w-full px-3 py-2 text-sm text-steel-900"
                  />
                </div>
              ))}

              <div className="pt-3 border-t border-steel-200 grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="New Branch Office Name"
                  value={newOffice.name}
                  onChange={(e) => setNewOffice({ ...newOffice, name: e.target.value })}
                  className="neo-input px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Branch Address"
                  value={newOffice.address}
                  onChange={(e) => setNewOffice({ ...newOffice, address: e.target.value })}
                  className="neo-input px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newOffice.name.trim()) return
                    updateContent((p) => ({
                      ...p,
                      offices: [...(p.offices || []), { ...newOffice, id: `off-${Date.now()}`, isHeadOffice: false }],
                    }))
                    setNewOffice({ name: '', address: '', phone: '', hours: 'Mon – Fri: 8:00 AM – 5:00 PM (WAT)', theme: 'light' })
                    showToast('Regional office added.')
                  }}
                  className="neo-btn bg-halcon-blue text-white text-xs font-bold px-4 py-2 rounded-xl"
                >
                  + Add Office
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: TECHNICAL FAQS */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <form onSubmit={addFaqItem} className="neo-card p-5 space-y-3">
              <h2 className="text-base font-extrabold text-halcon-navy">Add Technical FAQ</h2>
              <input
                type="text"
                required
                placeholder="Question"
                value={newFaq.question}
                onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                className="neo-input w-full px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="Detailed engineering answer..."
                value={newFaq.answer}
                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                className="neo-input w-full px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="neo-btn bg-halcon-blue text-white text-xs font-bold px-5 py-2.5 rounded-xl"
              >
                + Add FAQ
              </button>
            </form>

            <div className="space-y-3">
              {content.faqs.map((faq, idx) => {
                const isEditing = editingFaqId === faq.id
                return (
                  <div key={faq.id} className="neo-card p-4 space-y-2">
                    {isEditing ? (
                      <>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              faqs: p.faqs.map((f) =>
                                f.id === faq.id ? { ...f, question: e.target.value } : f,
                              ),
                            }))
                          }
                          className="neo-input w-full px-3 py-2 text-sm"
                        />
                        <textarea
                          rows={3}
                          value={faq.answer}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              faqs: p.faqs.map((f) =>
                                f.id === faq.id ? { ...f, answer: e.target.value } : f,
                              ),
                            }))
                          }
                          className="neo-input w-full px-3 py-2 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => setEditingFaqId(null)}
                          className="neo-btn bg-halcon-navy text-white text-xs font-bold px-4 py-1.5 rounded-lg"
                        >
                          Done
                        </button>
                      </>
                    ) : (
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h4 className="text-sm font-extrabold text-halcon-navy">{faq.question}</h4>
                          <p className="text-xs text-steel-600 mt-1">{faq.answer}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => moveFaq(idx, -1)}
                            aria-label="Move up"
                            className="p-1.5 rounded hover:bg-steel-100"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveFaq(idx, 1)}
                            aria-label="Move down"
                            className="p-1.5 rounded hover:bg-steel-100"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingFaqId(faq.id)}
                            aria-label="Edit FAQ"
                            className="p-1.5 rounded hover:bg-steel-100 text-halcon-blue"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((p) => ({
                                ...p,
                                faqs: p.faqs.filter((f) => f.id !== faq.id),
                              }))
                            }
                            aria-label="Delete FAQ"
                            className="p-1.5 rounded hover:bg-red-50 text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* TAB 8: PROJECT BRIEF & CONSULTATION INBOX */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="neo-card p-10 text-center">
                <Inbox className="w-10 h-10 text-steel-400 mx-auto mb-3" />
                <h3 className="text-base font-extrabold text-halcon-navy">No Inquiries Yet</h3>
                <p className="text-xs text-steel-600 mt-1">
                  Submitted project proposals and consultation bookings will appear here in real time.
                </p>
              </div>
            ) : (
              inquiries.map((inq) => (
                <div key={inq.id} className="neo-card p-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-extrabold text-halcon-navy">{inq.client_name}</h3>
                      {inq.organization && (
                        <span className="text-xs font-semibold text-steel-600">
                          • {inq.organization}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-halcon-blue">
                      {inq.discipline} • {inq.terrain} • {inq.preferred_hub}
                    </p>
                    <p className="text-xs text-steel-700">{inq.contact_info}</p>
                    {inq.notes && (
                      <p className="text-xs text-steel-600 bg-steel-50 border border-steel-200 rounded-lg p-3 mt-2">
                        {inq.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                    <select
                      value={inq.status}
                      onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                      className="neo-input px-3 py-2 text-xs font-bold text-halcon-navy"
                    >
                      <option value="New">New</option>
                      <option value="Reviewing">Reviewing</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Archived">Archived</option>
                    </select>
                    <span className="text-[11px] text-steel-400">{inq.created_at}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 9: NEWSLETTER */}
        {activeTab === 'newsletter' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form onSubmit={handleSendBroadcast} className="neo-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-halcon-navy">Broadcast Composer</h2>
                <div className="flex gap-1.5">
                  {NEWSLETTER_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setNewsletter(preset)}
                      className="px-2.5 py-1 rounded-lg bg-halcon-ice text-halcon-blue text-[11px] font-bold hover:bg-halcon-blue hover:text-white transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                placeholder="Top Badge (e.g. Engineering Dispatch)"
                value={newsletter.badge}
                onChange={(e) => setNewsletter({ ...newsletter, badge: e.target.value })}
                className="neo-input w-full px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Email Subject / Headline"
                value={newsletter.subject}
                onChange={(e) => setNewsletter({ ...newsletter, subject: e.target.value })}
                className="neo-input w-full px-3.5 py-2 text-sm"
              />
              <textarea
                rows={5}
                required
                placeholder="Write your newsletter message..."
                value={newsletter.body}
                onChange={(e) => setNewsletter({ ...newsletter, body: e.target.value })}
                className="neo-input w-full px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="CTA Button Label (optional)"
                  value={newsletter.ctaLabel}
                  onChange={(e) => setNewsletter({ ...newsletter, ctaLabel: e.target.value })}
                  className="neo-input px-3 py-2 text-sm"
                />
                <input
                  type="url"
                  placeholder="CTA URL (optional)"
                  value={newsletter.ctaUrl}
                  onChange={(e) => setNewsletter({ ...newsletter, ctaUrl: e.target.value })}
                  className="neo-input px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={sendingBroadcast}
                className="neo-btn w-full bg-halcon-blue text-white text-xs font-bold py-3 rounded-xl inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>
                  {sendingBroadcast
                    ? 'Dispatching Broadcast...'
                    : `Send Broadcast to All Subscribers (${subscribers.length})`}
                </span>
              </button>
            </form>

            <div className="space-y-6">
              <div className="neo-card p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-halcon-navy mb-2">
                  Live Email Preview
                </p>
                <iframe
                  title="Newsletter Preview"
                  srcDoc={buildNewsletterPreviewHtml(newsletter)}
                  className="w-full h-72 rounded-xl border border-steel-200 bg-steel-50"
                />
              </div>

              <div className="neo-card p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-halcon-navy">
                  Active Subscribers ({subscribers.length})
                </h3>
                {subscribers.length === 0 ? (
                  <p className="text-xs text-steel-500">No newsletter subscribers yet.</p>
                ) : (
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {subscribers.map((sub) => (
                      <div
                        key={sub.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-steel-50 border border-steel-200 text-xs"
                      >
                        <span className="font-semibold text-steel-800 truncate">{sub.email}</span>
                        <button
                          type="button"
                          onClick={async () => {
                            await halconApi.deleteSubscriber(sub.id)
                            loadBackendData()
                            showToast('Subscriber removed.')
                          }}
                          className="text-red-600 p-1 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: ADMIN ACCOUNTS & EMAILS / TEMPLATES */}
        {activeTab === 'admins' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Create New Admin */}
              <form onSubmit={handleCreateAdmin} className="neo-card p-5 space-y-3">
                <h2 className="text-base font-extrabold text-halcon-navy">Add Admin Account</h2>
                <p className="text-xs text-steel-600">
                  Added administrators sign in with their password + a 6-digit 5-minute Email OTP.
                </p>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={newAdmin.fullName}
                  onChange={(e) => setNewAdmin({ ...newAdmin, fullName: e.target.value })}
                  className="neo-input w-full px-3.5 py-2 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                  className="neo-input w-full px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Role (e.g. Operations Manager)"
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                  className="neo-input w-full px-3.5 py-2 text-sm"
                />
                <div className="neo-password-wrap">
                  <input
                    type={showNewAdminPass ? 'text' : 'password'}
                    required
                    minLength={8}
                    placeholder="Initial Password (8+ chars)"
                    value={newAdmin.password}
                    onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                    className="neo-input w-full px-3.5 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewAdminPass((v) => !v)}
                    aria-label={showNewAdminPass ? 'Hide password' : 'Show password'}
                    className="absolute right-3 text-steel-500 hover:text-halcon-blue"
                  >
                    {showNewAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <button
                  type="submit"
                  className="neo-btn w-full bg-halcon-blue text-white text-xs font-bold py-2.5 rounded-xl"
                >
                  Create Admin &amp; Send Invite
                </button>
              </form>

              {/* Active Admin Directory */}
              <div className="neo-card p-5 space-y-3">
                <h2 className="text-base font-extrabold text-halcon-navy">
                  Admin Directory ({admins.length})
                </h2>
                <div className="space-y-2.5">
                  {admins.map((adm) => (
                    <div
                      key={adm.id}
                      className="p-3 rounded-xl bg-steel-50 border border-steel-200 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-halcon-navy truncate">
                          {adm.full_name}
                        </p>
                        <p className="text-xs text-steel-600 truncate">{adm.email}</p>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            Number(adm.bypass_otp) === 1
                              ? 'bg-halcon-navy text-white'
                              : 'bg-halcon-ice text-halcon-blue'
                          }`}
                        >
                          {Number(adm.bypass_otp) === 1
                            ? 'PRIMARY • OTP BYPASS'
                            : '6-DIGIT OTP (5 MIN)'}
                        </span>
                      </div>
                      {Number(adm.bypass_otp) !== 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteAdmin(adm.id)}
                          aria-label="Remove admin"
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Email Template Live Previews & Test Sender */}
            <div className="neo-card p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-halcon-navy">
                  Branded Email Templates &amp; Live Testing
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { key: 'otp', label: '6-Digit OTP' },
                    { key: 'welcome_admin', label: 'Admin Invite' },
                    { key: 'quote_client', label: 'Client Receipt' },
                    { key: 'quote_team', label: 'Team Alert' },
                  ].map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setPreviewTemplate(t.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        previewTemplate === t.key
                          ? 'bg-halcon-navy text-white'
                          : 'bg-steel-100 text-steel-700 hover:bg-halcon-ice'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <iframe
                title="Email Template Preview"
                srcDoc={buildTemplatePreviewHtml(previewTemplate)}
                className="w-full h-80 rounded-xl border border-steel-200 bg-steel-50"
              />

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={testEmailTo}
                  onChange={(e) => setTestEmailTo(e.target.value)}
                  placeholder="Recipient email for live test..."
                  className="neo-input flex-1 px-3.5 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={handleTestEmail}
                  className="neo-btn bg-halcon-blue text-white text-xs font-bold px-5 py-2.5 rounded-xl"
                >
                  Send Live Test Email
                </button>
              </div>
            </div>

            {/* Email Delivery Audit Log */}
            <div className="neo-card p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-halcon-navy">
                Recent Email Activity ({emailLogs.length})
              </h3>
              {emailLogs.length === 0 ? (
                <p className="text-xs text-steel-500">No email events recorded yet.</p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {emailLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-3 rounded-lg bg-steel-50 border border-steel-200 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-bold text-halcon-navy">{log.subject}</span>
                        <p className="text-steel-600">{log.recipient}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-halcon-ice text-halcon-blue font-bold">
                        {log.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
