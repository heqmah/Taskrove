'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Task, calculateTaskProgress } from '@/types/task'
import { Clock, User, Tag } from 'lucide-react'

interface TaskCardProps {
  task: Task // Plain object, not class instance
  onStatusChange: (taskId: string, status: Task['status']) => void
  onEdit: (task: Task) => void
}

export function TaskCard({ task, onStatusChange, onEdit }: TaskCardProps) {
  const progress = calculateTaskProgress(task)
  
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  }

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-orange-100 text-orange-800',
    high: 'bg-red-100 text-red-800'
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{task.title}</CardTitle>
          <Badge className={statusColors[task.status]}>
            {task.status.replace('_', ' ')}
          </Badge>
        </div>
        {task.description && (
          <p className="text-sm text-muted-foreground mt-2">
            {task.description}
          </p>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Priority and Progress */}
        <div className="flex items-center justify-between">
          <Badge className={priorityColors[task.priority]}>
            {task.priority} priority
          </Badge>
          {task.estimatedHours && (
            <div className="text-sm text-muted-foreground">
              {progress.toFixed(0)}% complete
            </div>
          )}
        </div>

        {/* Tags */}
        {task.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-4 h-4 text-muted-foreground" />
            {task.tags.map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Time info */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {task.estimatedHours && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {task.estimatedHours}h estimated
            </div>
          )}
          {task.dueDate && (
            <div>
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
          
          {task.status === 'pending' && (
            <Button
              size="sm"
              onClick={() => onStatusChange(task.id, 'in_progress')}
            >
              Start
            </Button>
          )}
          
          {task.status === 'in_progress' && (
            <Button
              size="sm"
              onClick={() => onStatusChange(task.id, 'completed')}
            >
              Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
