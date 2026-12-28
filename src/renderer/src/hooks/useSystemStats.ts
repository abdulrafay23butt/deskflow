import { useEffect, useState } from 'react'
import type { SystemStats } from '@shared/types'

const HISTORY_LENGTH = 30

// Listens to stats PUSHED by the backend (main → renderer).
// Keeps the latest value plus a short history for the chart.
export function useSystemStats(): { stats: SystemStats | null; cpuHistory: number[] } {
  const [stats, setStats] = useState<SystemStats | null>(null)
  const [cpuHistory, setCpuHistory] = useState<number[]>([])

  useEffect(() => {
    const unsubscribe = window.api.system.onStats((next) => {
      setStats(next)
      setCpuHistory((prev) => [...prev, next.cpuUsage].slice(-HISTORY_LENGTH))
    })
    return unsubscribe // stop listening when the component unmounts
  }, [])

  return { stats, cpuHistory }
}
