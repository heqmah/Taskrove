// ❌ DON'T: Class instances are not serializable
// class Task {
//   constructor(public title: string) {}
// }

// ✅ DO: Use plain object interfaces instead
export interface Task {
  id: string
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  assigneeId?: string
  projectId: string
  priority: 'low' | 'medium' | 'high'
  dueDate?: string // Always string, never Date
  createdAt: string
  updatedAt?: string
  tags: string[]
  estimatedHours?: number
  actualHours?: number
}

// Factory function to create tasks (instead of class constructor)
export function createTask(data: Partial<Task> & { title: string; projectId: string }): Task {
  return {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    title: data.title,
    description: data.description || '',
    status: data.status || 'pending',
    assigneeId: data.assigneeId,
    projectId: data.projectId,
    priority: data.priority || 'medium',
    dueDate: data.dueDate,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: data.tags || [],
    estimatedHours: data.estimatedHours,
    actualHours: data.actualHours || 0
  }
}

// Utility functions (instead of class methods)
export function updateTaskStatus(task: Task, status: Task['status']): Task {
  return {
    ...task,
    status,
    updatedAt: new Date().toISOString()
  }
}

export function addTaskTag(task: Task, tag: string): Task {
  if (task.tags.includes(tag)) return task
  
  return {
    ...task,
    tags: [...task.tags, tag],
    updatedAt: new Date().toISOString()
  }
}

export function calculateTaskProgress(task: Task): number {
  if (!task.estimatedHours) return 0
  return Math.min((task.actualHours || 0) / task.estimatedHours * 100, 100)
}
