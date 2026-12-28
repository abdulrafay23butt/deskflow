import type { AppInfo, CreateTaskInput, SystemStats, Task, TaskStatus } from './types'

// The exact API the frontend can use as `window.api`.
// The preload script implements it; the renderer calls it.
export interface DeskflowApi {
  tasks: {
    list: () => Promise<Task[]>
    create: (input: CreateTaskInput) => Promise<Task>
    updateStatus: (id: string, status: TaskStatus) => Promise<Task>
    remove: (id: string) => Promise<void>
  }
  app: {
    getInfo: () => Promise<AppInfo>
    openDataFolder: () => Promise<void>
  }
  system: {
    // Subscribe to live stats pushed by the backend. Returns an unsubscribe function.
    onStats: (callback: (stats: SystemStats) => void) => () => void
  }
}
