import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { api } from '../services/api'

export type ServerWarmupStatus = 'checking' | 'waking' | 'ready' | 'error'

interface ServerStatusContextType {
  status: ServerWarmupStatus
  elapsedSeconds: number
  wasWaking: boolean
  retry: () => void
  reportServerUnavailable: () => void
}

const ServerStatusContext = createContext<ServerStatusContextType | undefined>(undefined)

const READY_CACHE_KEY = 'donbosco_server_ready_at'
const WAKING_SINCE_KEY = 'donbosco_server_waking_since'
const LAST_POLL_AT_KEY = 'donbosco_server_last_poll_at'

const READY_CACHE_TTL_MS = 20 * 1000
const WAKING_CACHE_TTL_MS = 2 * 60 * 1000
const POLL_INTERVAL_MS = 5000
const MAX_WAIT_MS = 90_000
const SLOW_RESPONSE_THRESHOLD_MS = 1500

function readStorageNumber (key: string): number | null {
  try {
    const raw = window.sessionStorage.getItem(key)
    if (!raw) return null
    const parsed = Number(raw)
    return Number.isFinite(parsed) ? parsed : null
  } catch {
    return null
  }
}

function writeStorageNumber (key: string, value: number): void {
  try {
    window.sessionStorage.setItem(key, String(value))
  } catch {
    // Ignore sessionStorage errors
  }
}

function removeStorageKey (key: string): void {
  try {
    window.sessionStorage.removeItem(key)
  } catch {
    // Ignore storage errors
  }
}

function hasRecentReadyCache (): boolean {
  const timestamp = readStorageNumber(READY_CACHE_KEY)
  return timestamp !== null && Date.now() - timestamp < READY_CACHE_TTL_MS
}

function saveReadyCache (): void {
  writeStorageNumber(READY_CACHE_KEY, Date.now())
}

function getActiveWakingSince (): number | null {
  const wakingSince = readStorageNumber(WAKING_SINCE_KEY)
  if (wakingSince === null) return null
  if (Date.now() - wakingSince >= WAKING_CACHE_TTL_MS) {
    removeStorageKey(WAKING_SINCE_KEY)
    return null
  }
  return wakingSince
}

function saveWakingSince (timestamp: number): void {
  if (readStorageNumber(WAKING_SINCE_KEY) === null) {
    writeStorageNumber(WAKING_SINCE_KEY, timestamp)
  }
}

function getLastPollAt (): number | null {
  return readStorageNumber(LAST_POLL_AT_KEY)
}

function saveLastPollAt (timestamp: number): void {
  writeStorageNumber(LAST_POLL_AT_KEY, timestamp)
}

export function clearServerWarmupCaches (): void {
  removeStorageKey(READY_CACHE_KEY)
  removeStorageKey(WAKING_SINCE_KEY)
  removeStorageKey(LAST_POLL_AT_KEY)
}

export const ServerStatusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<ServerWarmupStatus>('checking')
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [wasWaking, setWasWaking] = useState(false)

  const startedAtRef = useRef<number>(0)
  const cleanupRef = useRef<(() => void) | null>(null)

  const startWarmup = useCallback((shouldBypassCache: boolean) => {
    cleanupRef.current?.()
    cleanupRef.current = null

    if (shouldBypassCache) {
      clearServerWarmupCaches()
    } else if (hasRecentReadyCache()) {
      setStatus('ready')
      return
    }

    let isCancelled = false
    let pollTimeoutId: ReturnType<typeof setTimeout> | null = null
    let slowTimerId: ReturnType<typeof setTimeout> | null = null
    let elapsedIntervalId: ReturnType<typeof setInterval> | null = null

    const existingWakingSince = shouldBypassCache ? null : getActiveWakingSince()
    const now = Date.now()

    if (existingWakingSince !== null) {
      startedAtRef.current = existingWakingSince
      setElapsedSeconds(Math.floor((now - existingWakingSince) / 1000))
      setWasWaking(true)
      setStatus('waking')
    } else {
      startedAtRef.current = now
      setElapsedSeconds(0)
      setWasWaking(false)
      setStatus('checking')
    }

    const clearTimers = () => {
      if (pollTimeoutId) {
        clearTimeout(pollTimeoutId)
        pollTimeoutId = null
      }
      if (slowTimerId) {
        clearTimeout(slowTimerId)
        slowTimerId = null
      }
      if (elapsedIntervalId) {
        clearInterval(elapsedIntervalId)
        elapsedIntervalId = null
      }
    }

    elapsedIntervalId = setInterval(() => {
      if (isCancelled) return
      setElapsedSeconds(Math.floor((Date.now() - startedAtRef.current) / 1000))
    }, 1000)

    const markReady = () => {
      if (isCancelled) return
      clearTimers()
      removeStorageKey(WAKING_SINCE_KEY)
      removeStorageKey(LAST_POLL_AT_KEY)
      saveReadyCache()
      setStatus('ready')
    }

    const markError = () => {
      if (isCancelled) return
      clearTimers()
      setStatus('error')
    }

    const scheduleNextPoll = (delayMs: number) => {
      if (isCancelled) return
      pollTimeoutId = setTimeout(checkHealth, delayMs)
    }

    const checkHealth = async () => {
      if (isCancelled) return

      if (document.visibilityState === 'hidden') {
        scheduleNextPoll(POLL_INTERVAL_MS)
        return
      }

      if (existingWakingSince === null && Date.now() - startedAtRef.current >= MAX_WAIT_MS) {
        markError()
        return
      }

      saveLastPollAt(Date.now())

      if (existingWakingSince === null && !slowTimerId) {
        slowTimerId = setTimeout(() => {
          if (!isCancelled) {
            saveWakingSince(startedAtRef.current)
            setWasWaking(true)
            setStatus((current) => (current === 'checking' ? 'waking' : current))
          }
        }, SLOW_RESPONSE_THRESHOLD_MS)
      }

      const isHealthy = await api.checkHealth()
      if (isCancelled) return

      if (isHealthy) {
        markReady()
        return
      }

      if (slowTimerId) {
        clearTimeout(slowTimerId)
        slowTimerId = null
      }

      saveWakingSince(startedAtRef.current)

      if (Date.now() - startedAtRef.current >= MAX_WAIT_MS) {
        markError()
        return
      }

      setWasWaking(true)
      setStatus('waking')
      scheduleNextPoll(POLL_INTERVAL_MS)
    }

    const lastPollAt = shouldBypassCache ? null : getLastPollAt()
    const msSinceLastPoll = lastPollAt !== null ? now - lastPollAt : null

    if (
      existingWakingSince !== null &&
      msSinceLastPoll !== null &&
      msSinceLastPoll >= 0 &&
      msSinceLastPoll < POLL_INTERVAL_MS
    ) {
      scheduleNextPoll(POLL_INTERVAL_MS - msSinceLastPoll)
    } else {
      checkHealth()
    }

    cleanupRef.current = () => {
      isCancelled = true
      clearTimers()
    }
  }, [])

  useEffect(() => {
    startWarmup(false)
    return () => {
      cleanupRef.current?.()
      cleanupRef.current = null
    }
  }, [startWarmup])

  const retry = useCallback(() => {
    startWarmup(true)
  }, [startWarmup])

  const reportServerUnavailable = useCallback(() => {
    startWarmup(true)
  }, [startWarmup])

  return (
    <ServerStatusContext.Provider
      value={{
        status,
        elapsedSeconds,
        wasWaking,
        retry,
        reportServerUnavailable
      }}
    >
      {children}
    </ServerStatusContext.Provider>
  )
}

export const useServerStatus = () => {
  const context = useContext(ServerStatusContext)
  if (!context) {
    throw new Error('useServerStatus debe ser utilizado dentro de un ServerStatusProvider')
  }
  return context
}
