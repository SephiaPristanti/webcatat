"use client"

import { useState } from "react"
import type { Task } from "@/types/task"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"

interface TaskCardProps {
  task: Task
  onToggleStatus: (id: string) => void
  onUpdateTask: (id: string, updatedTask: Partial<Task>) => void
  onDeleteTask: (id: string) => void
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "bg-red-500/15 text-red-600 dark:text-red-400 border-red-200/50 dark:border-red-900/50"
    case "medium":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/50"
    case "low":
      return "bg-green-500/15 text-green-600 dark:text-green-400 border-green-200/50 dark:border-green-900/50"
    default:
      return "bg-slate-500/15 text-slate-600"
  }
}

const getPriorityLabel = (priority: string) => {
  switch (priority) {
    case "high":
      return "Tinggi"
    case "medium":
      return "Sedang"
    case "low":
      return "Rendah"
    default:
      return priority
  }
}

export default function TaskCard({ task, onToggleStatus, onUpdateTask, onDeleteTask }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || "",
    deadline: task.deadline || "",
  })

  const handleSaveEdit = () => {
    if (editData.title.trim()) {
      onUpdateTask(task.id, {
        title: editData.title,
        description: editData.description,
        deadline: editData.deadline || undefined,
      })
      setIsEditing(false)
    }
  }

  const isOverdue = task.deadline && !task.completed && new Date(task.deadline) < new Date()

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 ease-in-out animate-slideIn border-l-4 ${
        task.completed
          ? "opacity-60 border-l-muted"
          : isOverdue
            ? "border-l-red-500 shadow-red-500/10 shadow-lg"
            : "border-l-primary"
      } hover:shadow-lg`}
    >
      <div className="p-5">
        {isEditing ? (
          <div className="space-y-3">
            <Input
              type="text"
              value={editData.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              className="font-semibold bg-background/50 border-input focus:border-primary focus:ring-primary/20 transition-all duration-300"
            />
            <Textarea
              value={editData.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              rows={2}
              placeholder="Deskripsi..."
              className="bg-background/50 border-input focus:border-primary focus:ring-primary/20 transition-all duration-300"
            />
            <Input
              type="date"
              value={editData.deadline}
              onChange={(e) => setEditData({ ...editData, deadline: e.target.value })}
              className="bg-background/50 border-input focus:border-primary focus:ring-primary/20 transition-all duration-300"
            />
            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleSaveEdit}
                size="sm"
                className="bg-primary hover:bg-primary/90 transition-all duration-300"
              >
                Simpan
              </Button>
              <Button onClick={() => setIsEditing(false)} size="sm" variant="outline">
                Batal
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleStatus(task.id)}
                  className="mt-1 h-5 w-5 rounded cursor-pointer accent-primary border-input"
                />
                <div className="flex-1">
                  <h3
                    className={`font-semibold text-base transition-all duration-300 ${
                      task.completed ? "line-through text-muted-foreground" : "text-foreground"
                    }`}
                  >
                    {task.title}
                  </h3>
                  {task.description && (
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        task.completed ? "text-muted-foreground line-through" : "text-muted-foreground"
                      }`}
                    >
                      {task.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 hover:bg-primary/10 rounded-lg transition-all duration-300 text-primary"
                  title="Edit"
                  aria-label="Edit task"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="p-2 hover:bg-destructive/10 rounded-lg transition-all duration-300 text-destructive"
                  title="Hapus"
                  aria-label="Delete task"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-300 ${getPriorityColor(task.priority)}`}
              >
                {getPriorityLabel(task.priority)}
              </span>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent/15 text-accent border border-accent/30 dark:border-accent/50">
                {task.category}
              </span>
              {task.deadline && (
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-300 ${
                    isOverdue
                      ? "bg-red-500/15 text-red-600 dark:text-red-400 border-red-200/50 dark:border-red-900/50"
                      : "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-900/50"
                  }`}
                >
                  {new Date(task.deadline).toLocaleDateString("id-ID", {
                    month: "short",
                    day: "numeric",
                  })}
                  {isOverdue && " (Overdue)"}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
