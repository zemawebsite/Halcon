import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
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

  useEffect(() => {
    let active = true
    halconApi
      .getSiteContent()
      .then((res) => {
        if (active && res?.content) {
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
    return () => {
      active = false
    }
  }, [])

  const updateContent = useCallback((updater) => {
    setContent((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      setSyncStatus('saving')
      halconApi
        .saveSiteContent(next)
        .then(() => setSyncStatus('synced'))
        .catch(() => setSyncStatus('offline'))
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
