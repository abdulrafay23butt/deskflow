import { useCallback, useEffect, useState } from 'react'
import type { Task, TaskStatus } from '@shared/types'

interface UseTasksResult {
  tasks: Task[]
  loading: boolean
  error: string | null
  createTask: (title: string) => Promise<void>
  updateStatus: (id: string, status: TaskStatus) => Promise<void>
  deleteTask: (id: string) => Promise<void>
}

// Asks the backend for data (renderer → main → renderer).
// Same idea as calling fetch('/api/tasks') in a Next.js app.
export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Initial load when the component mounts
  useEffect(() => {
    window.api.tasks
      .list()
      .then(setTasks)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // Runs an action against the backend, then reloads the list
  const run = useCallback(async (action: () => Promise<unknown>) => {
    try {
      await action()
      setTasks(await window.api.tasks.list())
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    }
  }, [])

  return {
    tasks,
    loading,
    error,
    createTask: (title) => run(() => window.api.tasks.create({ title })),
    updateStatus: (id, status) => run(() => window.api.tasks.updateStatus(id, status)),
    deleteTask: (id) => run(() => window.api.tasks.remove(id))
  }
}
