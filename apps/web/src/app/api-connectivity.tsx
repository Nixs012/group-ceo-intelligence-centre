'use client'

import { useEffect, useState } from 'react'

type Connectivity = 'checking' | 'connected' | 'unavailable'

export default function ApiConnectivity() {
  const [connectivity, setConnectivity] = useState<Connectivity>('checking')

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return

    const controller = new AbortController()
    let active = true
    const timeout = setTimeout(() => controller.abort(), 5000)
    const apiBaseUrl =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1'

    fetch(`${apiBaseUrl.replace(/\/$/, '')}/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Health request returned ${response.status}`)
        setConnectivity('connected')
      })
      .catch(() => {
        if (active) setConnectivity('unavailable')
      })
      .finally(() => clearTimeout(timeout))

    return () => {
      active = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  if (process.env.NODE_ENV !== 'development') return null

  const statusText = {
    checking: 'Checking',
    connected: 'Connected',
    unavailable: 'Unavailable',
  }[connectivity]

  return (
    <p aria-live="polite" className="mt-2 text-sm text-gray-400">
      API connectivity: {statusText}
    </p>
  )
}
