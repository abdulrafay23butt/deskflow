import { contextBridge, ipcRenderer, type IpcRendererEvent } from 'electron'
import { IPC } from '@shared/ipc-channels'
import type { DeskflowApi } from '@shared/api'
import type { SystemStats } from '@shared/types'

// The bridge. It turns IPC messages into simple functions the UI can call.
// We expose ONLY these functions, never the whole ipcRenderer, so the
// web page can't send arbitrary messages to the backend (security).

const api: DeskflowApi = {
  tasks: {
    list: () => ipcRenderer.invoke(IPC.TASKS_LIST),
    create: (input) => ipcRenderer.invoke(IPC.TASKS_CREATE, input),
    updateStatus: (id, status) => ipcRenderer.invoke(IPC.TASKS_UPDATE_STATUS, id, status),
    remove: (id) => ipcRenderer.invoke(IPC.TASKS_DELETE, id)
  },
  app: {
    getInfo: () => ipcRenderer.invoke(IPC.APP_GET_INFO),
    openDataFolder: () => ipcRenderer.invoke(IPC.APP_OPEN_DATA_FOLDER)
  },
  system: {
    onStats: (callback) => {
      const listener = (_event: IpcRendererEvent, stats: SystemStats): void => callback(stats)
      ipcRenderer.on(IPC.SYSTEM_STATS, listener)
      return () => ipcRenderer.removeListener(IPC.SYSTEM_STATS, listener)
    }
  }
}

// Makes it available in the UI as `window.api`
contextBridge.exposeInMainWorld('api', api)
