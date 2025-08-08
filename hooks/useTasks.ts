'use client'

import { useState, useCallback } from 'react'
import { Task, createTask, updateTaskStatus, addTaskTag } from '@/types/task'

export function useTasks(projectId?: string) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const addTask = useCallback((taskData: { title: string; description?: string }) => {
    if (!projectId) return

    const newTask = createTask({
      ...taskData,
      projectId
    })

    setTasks(prev => [...prev, newTask])
    return newTask
  }, [projectId])

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
        : task
    ))
  }, [])

  const changeTaskStatus = useCallback((taskId: string, status: Task['status']) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? updateTaskStatus(task, status) : task
    ))
  }, [])

  const addTagToTask = useCallback((taskId: string, tag: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? addTaskTag(task, tag) : task
    ))
  }, [])

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId))
  }, [])

  // Filter tasks by status
  const getTasksByStatus = useCallback((status: Task['status']) => {
    return tasks.filter(task => task.status === status)
  }, [tasks])

  return {
    tasks,
    isLoading,
    addTask,
    updateTask,
    changeTaskStatus,
    addTagToTask,
    deleteTask,
    getTasksByStatus,
    pendingTasks: getTasksByStatus('pending'),
    inProgressTasks: getTasksByStatus('in_progress'),
    completedTasks: getTasksByStatus('completed')
  }
}
