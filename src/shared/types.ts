// Data shapes shared by the backend (main) and the frontend (renderer).
// Both sides import from here, so they always agree on what the data looks like.

export type TaskStatus = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  createdAt: string // ISO date string
}

export interface CreateTaskInput {
  title: string
}

export interface SystemStats {
  cpuUsage: number // 0-100 (%)
  memory: {
    total: number // bytes
    used: number // bytes
    usedPercent: number // 0-100
  }
  uptime: number // seconds since the computer booted
  timestamp: number
}

export interface AppInfo {
  name: string
  version: string
  platform: string
  arch: string
  versions: {
    electron: string
    chrome: string
    node: string
  }
  dataPath: string // where the backend saves tasks.json
}
