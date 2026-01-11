"use client"

import type React from "react"

import { useState } from "react"
import type { Task } from "@/types/task"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TaskFormProps {
  onAddTask: (task: Omit<Task, "id" | "createdAt">) => void
  categories: string[]
}

export default function TaskForm({ onAddTask, categories }: TaskFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    newCategory: "",
    priority: "medium" as const,
    deadline: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    const category = formData.category || formData.newCategory || "Umum"

    onAddTask({
      title: formData.title,
      description: formData.description,
      category,
      priority: formData.priority,
      deadline: formData.deadline || undefined,
      completed: false,
    })

    setFormData({
      title: "",
      description: "",
      category: "",
      newCategory: "",
      priority: "medium",
      deadline: "",
    })
  }

  return (
    <Card className="sticky top-24 glass-effect backdrop-blur-sm border shadow-lg">
      <CardHeader>
        <CardTitle className="text-foreground">Tambah Tugas Baru</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-foreground">Judul Tugas</label>
            <Input
              type="text"
              placeholder="Masukkan judul tugas..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="bg-background/50 border-input focus:border-primary focus:ring-primary/20 transition-all duration-300"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-foreground">Deskripsi</label>
            <Textarea
              placeholder="Masukkan deskripsi (opsional)..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="resize-none bg-background/50 border-input focus:border-primary focus:ring-primary/20 transition-all duration-300"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-2 text-foreground">Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-lg border border-input bg-background/50 px-3 py-2 text-sm focus:border-primary focus:ring-primary/20 transition-all duration-300"
              >
                <option value="">Pilih...</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-foreground">Baru</label>
              <Input
                type="text"
                placeholder="Kategori baru..."
                value={formData.newCategory}
                onChange={(e) => setFormData({ ...formData, newCategory: e.target.value })}
                disabled={!!formData.category}
                className="bg-background/50 border-input focus:border-primary focus:ring-primary/20 transition-all duration-300 disabled:opacity-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold mb-2 text-foreground">Prioritas</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                className="w-full rounded-lg border border-input bg-background/50 px-3 py-2 text-sm focus:border-primary focus:ring-primary/20 transition-all duration-300"
              >
                <option value="low">Rendah</option>
                <option value="medium">Sedang</option>
                <option value="high">Tinggi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-foreground">Deadline</label>
              <Input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="bg-background/50 border-input focus:border-primary focus:ring-primary/20 transition-all duration-300"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="bg-gradient-to-r from-cyan-500 to-blue-500"
          >
            Tambah Tugas
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
