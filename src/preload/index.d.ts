import type { DeskflowApi } from '@shared/api'

// Tells TypeScript in the renderer that `window.api` exists and what it contains
declare global {
  interface Window {
    api: DeskflowApi
  }
}
