"use client"

import type { Task } from "@/types/task"
import TaskCard from "./task-card"

interface TaskListProps {
  tasks: Task[]
  onToggleStatus: (id: string) => void
  onUpdateTask: (id: string, updatedTask: Partial<Task>) => void
  onDeleteTask: (id: string) => void
}

export default function TaskList({ tasks, onToggleStatus, onUpdateTask, onDeleteTask }: TaskListProps) {
  // Sort tasks: incomplete first, then by priority and deadline
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1

    const priorityOrder = { high: 0, medium: 1, low: 2 }
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }

    if (a.deadline && b.deadline) return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    return b.createdAt.localeCompare(a.createdAt)
  })

  return (
    <div className="space-y-3">
      {sortedTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onUpdateTask={onUpdateTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  )
}
