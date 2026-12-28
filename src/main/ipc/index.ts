import { registerAppIpc } from './app.ipc'
import { registerTaskIpc } from './tasks.ipc'

// Registers every request/response handler once, at startup.
export function registerIpcHandlers(): void {
  registerTaskIpc()
  registerAppIpc()
}
