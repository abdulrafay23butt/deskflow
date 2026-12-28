import os from 'os'
import type { SystemStats } from '@shared/types'

// Reads real stats from the computer using Node's `os` module.
// The renderer (browser side) can't do this; only the backend can.

let previousCpu = readCpuTimes()

function readCpuTimes(): { idle: number; total: number } {
  let idle = 0
  let total = 0
  for (const cpu of os.cpus()) {
    const t = cpu.times
    idle += t.idle
    total += t.user + t.nice + t.sys + t.idle + t.irq
  }
  return { idle, total }
}

function getCpuUsage(): number {
  // CPU % = how much of the time since the last sample was NOT idle
  const current = readCpuTimes()
  const idleDiff = current.idle - previousCpu.idle
  const totalDiff = current.total - previousCpu.total
  previousCpu = current
  if (totalDiff === 0) return 0
  return Math.round((1 - idleDiff / totalDiff) * 1000) / 10
}

export function getSystemStats(): SystemStats {
  const total = os.totalmem()
  const used = total - os.freemem()
  return {
    cpuUsage: getCpuUsage(),
    memory: { total, used, usedPercent: Math.round((used / total) * 1000) / 10 },
    uptime: os.uptime(),
    timestamp: Date.now()
  }
}
