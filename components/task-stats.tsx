"use client"

import type { Task } from "@/types/task"
import { Card } from "@/components/ui/card"

interface TaskStatsProps {
  tasks: Task[]
}

export default function TaskStats({ tasks }: TaskStatsProps) {
  const completed = tasks.filter((t) => t.completed).length
  const pending = tasks.length - completed
  const overdue = tasks.filter((t) => t.deadline && !t.completed && new Date(t.deadline) < new Date()).length

  const stats = [
    {
      label: "Total",
      value: tasks.length,
      icon: "📋",
      color: "from-blue-500/20 to-blue-500/5 border-blue-200/50 dark:border-blue-900/50",
    },
    {
      label: "Selesai",
      value: completed,
      icon: "✓",
      color: "from-green-500/20 to-green-500/5 border-green-200/50 dark:border-green-900/50",
    },
    {
      label: "Pending",
      value: pending,
      icon: "⏱",
      color: "from-amber-500/20 to-amber-500/5 border-amber-200/50 dark:border-amber-900/50",
    },
    {
      label: "Overdue",
      value: overdue,
      icon: "⚠",
      color: "from-red-500/20 to-red-500/5 border-red-200/50 dark:border-red-900/50",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 mb-8 sm:grid-cols-4">
      {stats.map((stat, idx) => (
        <Card
          key={stat.label}
          className={`bg-gradient-to-br ${stat.color} p-5 border transition-all duration-300 hover:shadow-lg hover:scale-105 animate-slideIn`}
          style={{ animationDelay: `${idx * 50}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
            </div>
            <span className="text-2xl">{stat.icon}</span>
          </div>
        </Card>
      ))}
    </div>
  )
}
