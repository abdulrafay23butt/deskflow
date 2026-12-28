import { app, ipcMain, shell } from 'electron'
import { IPC } from '@shared/ipc-channels'
import type { AppInfo } from '@shared/types'
import { taskService } from '../services/task.service'

export function registerAppIpc(): void {
  ipcMain.handle(IPC.APP_GET_INFO, (): AppInfo => {
    console.log('[ipc] app:get-info')
    return {
      name: app.getName(),
      version: app.getVersion(),
      platform: process.platform,
      arch: process.arch,
      versions: {
        electron: process.versions.electron,
        chrome: process.versions.chrome,
        node: process.versions.node
      },
      dataPath: taskService.getFilePath()
    }
  })

  // An OS-level feature the browser could never do on its own
  ipcMain.handle(IPC.APP_OPEN_DATA_FOLDER, async () => {
    console.log('[ipc] app:open-data-folder')
    shell.showItemInFolder(taskService.getFilePath())
  })
}
