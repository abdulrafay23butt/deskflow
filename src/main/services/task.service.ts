import { app } from 'electron'
import { randomUUID } from 'crypto'
import { readFile, writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import type { CreateTaskInput, Task, TaskStatus } from '@shared/types'

// Business logic for tasks. This file knows nothing about IPC or the UI:
// it just reads and writes a JSON file on disk, like a tiny database.
// (In a bigger app you could swap this for SQLite without touching the UI.)

const SEED_TASKS: Task[] = [
  {
    id: randomUUID(),
    title: 'Learn the main process',
    status: 'done',
    createdAt: new Date().toISOString()
  },
  {
    id: randomUUID(),
    title: 'Understand preload & contextBridge',
    status: 'in-progress',
    createdAt: new Date().toISOString()
  },
  {
    id: randomUUID(),
    title: 'Build my own IPC handler',
    status: 'todo',
    createdAt: new Date().toISOString()
  }
]

class TaskService {
  // userData = ~/Library/Application Support/deskflow on macOS
  private readonly filePath = join(app.getPath('userData'), 'tasks.json')
  private tasks: Task[] | null = null // in-memory cache

  getFilePath(): string {
    return this.filePath
  }

  async list(): Promise<Task[]> {
    const tasks = await this.load()
    return [...tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const tasks = await this.load()
    const task: Task = {
      id: randomUUID(),
      title: input.title.trim(),
      status: 'todo',
      createdAt: new Date().toISOString()
    }
    tasks.push(task)
    await this.save()
    return task
  }

  async updateStatus(id: string, status: TaskStatus): Promise<Task> {
    const tasks = await this.load()
    const task = tasks.find((t) => t.id === id)
    if (!task) throw new Error(`Task not found: ${id}`)
    task.status = status
    await this.save()
    return task
  }

  async remove(id: string): Promise<void> {
    const tasks = await this.load()
    this.tasks = tasks.filter((t) => t.id !== id)
    await this.save()
  }

  private async load(): Promise<Task[]> {
    if (this.tasks) return this.tasks
    try {
      this.tasks = JSON.parse(await readFile(this.filePath, 'utf-8')) as Task[]
    } catch {
      // First launch (no file yet): start with some sample tasks
      this.tasks = SEED_TASKS
      await this.save()
    }
    return this.tasks
  }

  private async save(): Promise<void> {
    await mkdir(app.getPath('userData'), { recursive: true })
    await writeFile(this.filePath, JSON.stringify(this.tasks, null, 2), 'utf-8')
  }
}

export const taskService = new TaskService()
