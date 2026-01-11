"use client"

import { useState, useEffect } from "react"
import TaskForm from "@/components/task-form"
import TaskList from "@/components/task-list"
import TaskStats from "@/components/task-stats"
import type { Task } from "@/types/task"

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(true)

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks")
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (e) {
        console.error("Failed to load tasks:", e)
      }
    }
    setIsLoading(false)
  }, [])

  // Save tasks to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("tasks", JSON.stringify(tasks))
    }
  }, [tasks, isLoading])

  const addTask = (newTask: Omit<Task, "id" | "createdAt">) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setTasks([task, ...tasks])
  }

  const updateTask = (id: string, updatedTask: Partial<Task>) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, ...updatedTask } : task)))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const toggleTaskStatus = (id: string) => {
    updateTask(id, { completed: !tasks.find((t) => t.id === id)?.completed })
  }

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const statusMatch =
      filter === "all" || (filter === "completed" && task.completed) || (filter === "pending" && !task.completed)
    const categoryMatch = selectedCategory === "all" || task.category === selectedCategory
    return statusMatch && categoryMatch
  })

  const categories = Array.from(new Set(tasks.map((t) => t.category)))

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="sticky top-0 z-40 glass-effect border-b">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-pretty">
                <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                  Sistem Pencatatan Tugas Harian
                </span>
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">Kelola tugas-tugas harian dengan efisien</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="animate-slideIn">
          <TaskStats tasks={tasks} />
        </div>

        {/* Content Grid */}
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Form - Sidebar */}
          <div className="lg:col-span-1">
            <TaskForm onAddTask={addTask} categories={categories} />
          </div>

          {/* Task List - Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-6 space-y-4">
              {/* Status Filter */}
              <div className="flex flex-wrap gap-2">
                {(["all", "pending", "completed"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      filter === f
                        ? "bg-gradient-to-r from-cyan-500 to-blue-500"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:shadow-lg hover:scale-105"
                    }`}
                  >
                    {f === "all" ? "Semua" : f === "completed" ? "Selesai" : "Pending"}
                  </button>
                ))}
              </div>

              {/* Category Filter */}
              {categories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === "all"
                        ? "bg-accent text-accent-foreground shadow-md"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:shadow-lg hover:scale-105"
                    }`}
                  >
                    Semua Kategori
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                        selectedCategory === cat
                          ? "bg-secondary text-secondary-foreground shadow-md"
                          : "bg-muted/50 text-muted-foreground hover:bg-muted hover:shadow-lg hover:scale-105"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tasks */}
            {filteredTasks.length > 0 ? (
              <TaskList
                tasks={filteredTasks}
                onToggleStatus={toggleTaskStatus}
                onUpdateTask={updateTask}
                onDeleteTask={deleteTask}
              />
            ) : (
              <div className="rounded-lg border-2 border-dashed border-border bg-card/50 p-12 text-center backdrop-blur">
                <div className="text-muted-foreground">
                  <p className="text-lg font-medium">Tidak ada tugas</p>
                  <p className="text-sm mt-1">Mulai dengan membuat tugas baru</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
