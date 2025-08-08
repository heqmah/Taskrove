'use client'

import { Task } from '@/types/task'
import { TaskCard } from './TaskCard'
import { useTasks } from '@/hooks/useTasks'

interface TaskListProps {
  projectId: string
  initialTasks?: Task[] // Plain objects only
}

export function TaskList({ projectId, initialTasks = [] }: TaskListProps) {
  const { 
    tasks, 
    changeTaskStatus, 
    updateTask,
    pendingTasks,
    inProgressTasks,
    completedTasks 
  } = useTasks(projectId)

  const handleEdit = (task: Task) => {
    // Handle task editing
    console.log('Edit task:', task)
  }

  return (
    <div className="space-y-6">
      {/* Pending Tasks */}
      <div>
        <h3 className="text-lg font-semibold mb-3">
          Pending ({pendingTasks.length})
        </h3>
        <div className="grid gap-4">
          {pendingTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={changeTaskStatus}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>

      {/* In Progress Tasks */}
      <div>
        <h3 className="text-lg font-semibold mb-3">
          In Progress ({inProgressTasks.length})
        </h3>
        <div className="grid gap-4">
          {inProgressTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={changeTaskStatus}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>

      {/* Completed Tasks */}
      <div>
        <h3 className="text-lg font-semibold mb-3">
          Completed ({completedTasks.length})
        </h3>
        <div className="grid gap-4">
          {completedTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={changeTaskStatus}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
