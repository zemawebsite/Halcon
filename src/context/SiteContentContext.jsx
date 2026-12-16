import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import { DEFAULT_SITE_CONTENT } from '../data/halconData'
import { halconApi } from '../lib/api'

const STORAGE_KEY = 'halcon_site_content_v2'
const SiteContentContext = createContext(null)

function mergeWithDefaults(incoming) {
  if (!incoming || typeof incoming !== 'object') return DEFAULT_SITE_CONTENT
  return {
    ...DEFAULT_SITE_CONTENT,
    ...incoming,
    company: { ...DEFAULT_SITE_CONTENT.company, ...(incoming.company || {}) },
    hero: { ...DEFAULT_SITE_CONTENT.hero, ...(incoming.hero || {}) },
    story: { ...DEFAULT_SITE_CONTENT.story, ...(incoming.story || {}) },
    showcaseSection: {
      ...DEFAULT_SITE_CONTENT.showcaseSection,
      ...(incoming.showcaseSection || {}),
    },
    showcaseBanner: {
      ...DEFAULT_SITE_CONTENT.showcaseBanner,
      ...(incoming.showcaseBanner || {}),
    },
  }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY)
      return cached ? mergeWithDefaults(JSON.parse(cached)) : DEFAULT_SITE_CONTENT
    } catch {
      return DEFAULT_SITE_CONTENT
    }
  })
  const [syncStatus, setSyncStatus] = useState('synced')
  const saveTimerRef = useRef(null)

  const refreshFromCloud = useCallback(() => {
    halconApi
      .getSiteContent()
      .then((res) => {
        if (res?.content) {
          const merged = mergeWithDefaults(res.content)
          setContent(merged)
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // graceful fallback
      })
  }, [])

  useEffect(() => {
    refreshFromCloud()

    // Instant cross-tab live sync (when editing in /admin/ and viewing public site side-by-side)
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setContent(mergeWithDefaults(JSON.parse(e.newValue)))
        } catch {
          // ignore
        }
      }
    }

    // Auto-refresh from cloud when tab regains focus
    const onFocus = () => refreshFromCloud()

    window.addEventListener('storage', onStorage)
    window.addEventListener('focus', onFocus)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('focus', onFocus)
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [refreshFromCloud])

  const updateContent = useCallback((updater) => {
    setContent((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      setSyncStatus('saving')
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
      saveTimerRef.current = setTimeout(() => {
        halconApi
          .saveSiteContent(next)
          .then(() => setSyncStatus('synced'))
          .catch(() => setSyncStatus('offline'))
      }, 350)
      return next
    })
  }, [])

  return (
    <SiteContentContext.Provider value={{ content, updateContent, syncStatus }}>
      {children}
    </SiteContentContext.Provider>
  )
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext)
  if (!ctx) {
    return { content: DEFAULT_SITE_CONTENT, updateContent: () => {}, syncStatus: 'synced' }
  }
  return ctx
}
