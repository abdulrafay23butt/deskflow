import { ipcMain } from 'electron'
import { IPC } from '@shared/ipc-channels'
import type { CreateTaskInput, TaskStatus } from '@shared/types'
import { taskService } from '../services/task.service'

// The "API routes" for tasks, like app/api/tasks/route.ts in Next.js.
// Each handler: validate input → call the service → return the result.
// Whatever you return here becomes the resolved value of `invoke()` in the UI.
// If you throw, the UI's `await` rejects with that error.

const VALID_STATUSES: TaskStatus[] = ['todo', 'in-progress', 'done']

export function registerTaskIpc(): void {
  ipcMain.handle(IPC.TASKS_LIST, async () => {
    console.log('[ipc] tasks:list')
    return taskService.list()
  })

  ipcMain.handle(IPC.TASKS_CREATE, async (_event, input: CreateTaskInput) => {
    console.log('[ipc] tasks:create', input)
    // Never trust data from the renderer: validate it, just like a web API
    if (typeof input?.title !== 'string' || input.title.trim() === '') {
      throw new Error('Task title is required')
    }
    return taskService.create(input)
  })

  ipcMain.handle(IPC.TASKS_UPDATE_STATUS, async (_event, id: string, status: TaskStatus) => {
    console.log('[ipc] tasks:update-status', id, status)
    if (!VALID_STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`)
    return taskService.updateStatus(id, status)
  })

  ipcMain.handle(IPC.TASKS_DELETE, async (_event, id: string) => {
    console.log('[ipc] tasks:delete', id)
    return taskService.remove(id)
  })
}
