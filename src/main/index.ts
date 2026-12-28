import { app, BrowserWindow } from 'electron'
import { electronApp, optimizer } from '@electron-toolkit/utils'
import { registerIpcHandlers } from './ipc'
import { initAutoUpdates } from './updater'
import { createMainWindow } from './window'

// Entry point of the backend. Kept small on purpose:
// it only wires things together. The real work lives in ipc/ and services/.

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.deskflow.app')

  // F12 toggles DevTools in development
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  registerIpcHandlers() // 1. set up the "API routes"
  createMainWindow() // 2. open the UI
  initAutoUpdates() // 3. check GitHub Releases for a newer version

  // macOS: re-open a window when the dock icon is clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow()
  })
})

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
