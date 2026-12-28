import { useEffect, useState } from 'react'
import type { AppInfo } from '@shared/types'

export function useAppInfo(): AppInfo | null {
  const [info, setInfo] = useState<AppInfo | null>(null)

  useEffect(() => {
    window.api.app.getInfo().then(setInfo)
  }, [])

  return info
}
