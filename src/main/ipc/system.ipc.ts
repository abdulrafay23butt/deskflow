import type { BrowserWindow } from 'electron'
import { IPC } from '@shared/ipc-channels'
import { getSystemStats } from '../services/system.service'

// The other direction: the backend PUSHES data to the UI without being asked.
// (Like a WebSocket in a web app.) Every 2 seconds we send fresh stats.

const INTERVAL_MS = 2000

export function startSystemStatsBroadcast(window: BrowserWindow): void {
  const timer = setInterval(() => {
    if (window.isDestroyed()) return
    window.webContents.send(IPC.SYSTEM_STATS, getSystemStats())
  }, INTERVAL_MS)

  // Stop sending when the window closes, to avoid leaks
  window.on('closed', () => clearInterval(timer))
}
