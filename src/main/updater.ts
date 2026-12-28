import { app } from 'electron'
import { autoUpdater } from 'electron-updater'

// Checks GitHub Releases for a newer version. If one exists, it downloads
// in the background and installs the next time the app restarts.
export function initAutoUpdates(): void {
  // No updates while developing (npm run dev): only in the installed app
  if (!app.isPackaged) return

  autoUpdater.on('update-available', (info) => console.log('[updater] found', info.version))
  autoUpdater.on('update-downloaded', (info) => console.log('[updater] ready', info.version))

  autoUpdater.checkForUpdatesAndNotify().catch((err: Error) => {
    // e.g. offline, or macOS rejecting an unsigned update; the app keeps working
    console.error('[updater]', err.message)
  })
}
