export interface Task {
  id: string
  title: string
  description?: string
  category: string
  priority: "low" | "medium" | "high"
  deadline?: string
  completed: boolean
  createdAt: string
}
