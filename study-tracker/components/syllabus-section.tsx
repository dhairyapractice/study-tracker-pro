"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, BookOpen, CheckCircle2 } from "lucide-react"

interface ChecklistItem {
  id: string
  label: string
  completed: boolean
}

interface Chapter {
  id: string
  name: string
  checklist: ChecklistItem[]
}

interface TodoItem {
  id: string
  text: string
  completed: boolean
}

interface SyllabusSectionProps {
  subject: string
  chapters: Chapter[]
  todos: TodoItem[]
  onChapterUpdate: (chapterId: string, checklistId: string, completed: boolean) => void
  onTodoUpdate: (todoId: string, completed: boolean) => void
  onTodoAdd: (text: string) => void
  onTodoDelete: (todoId: string) => void
}

export function SyllabusSection({
  subject,
  chapters,
  todos,
  onChapterUpdate,
  onTodoUpdate,
  onTodoAdd,
  onTodoDelete,
}: SyllabusSectionProps) {
  const [newTodo, setNewTodo] = useState("")

  // Calculate overall progress
  const totalItems = chapters.reduce((acc, chapter) => acc + chapter.checklist.length, 0)
  const completedItems = chapters.reduce(
    (acc, chapter) => acc + chapter.checklist.filter((item) => item.completed).length,
    0,
  )
  const progressPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      onTodoAdd(newTodo.trim())
      setNewTodo("")
    }
  }

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              {subject} Syllabus Progress
            </span>
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {progressPercentage}%
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={progressPercentage} className="h-3 mb-2" />
          <p className="text-sm text-muted-foreground">
            {completedItems} of {totalItems} tasks completed
          </p>
        </CardContent>
      </Card>

      {/* Syllabus Chapters */}
      <Card>
        <CardHeader>
          <CardTitle>Syllabus Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {chapters.map((chapter) => {
            const chapterProgress = Math.round(
              (chapter.checklist.filter((item) => item.completed).length / chapter.checklist.length) * 100,
            )
            const isChapterComplete = chapterProgress === 100

            return (
              <div
                key={chapter.id}
                className={`border rounded-lg p-4 transition-all duration-300 ${
                  isChapterComplete ? "border-green-500/50 bg-green-500/5" : "border-border"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    {isChapterComplete && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                    {chapter.name}
                  </h4>
                  <Badge variant={isChapterComplete ? "default" : "outline"}>{chapterProgress}%</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {chapter.checklist.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center space-x-3 p-2 rounded-md transition-all duration-200 hover:bg-muted/50 ${
                        item.completed ? "bg-green-500/5" : ""
                      }`}
                    >
                      <Checkbox
                        id={`${chapter.id}-${item.id}`}
                        checked={item.completed}
                        onCheckedChange={(checked) => onChapterUpdate(chapter.id, item.id, checked as boolean)}
                        className="data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
                      />
                      <label
                        htmlFor={`${chapter.id}-${item.id}`}
                        className={`text-sm cursor-pointer flex-1 transition-all duration-200 ${
                          item.completed ? "line-through text-muted-foreground" : "text-foreground hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </label>
                      {item.completed && <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Daily To-Do List */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Tasks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add new todo */}
          <div className="flex gap-2">
            <Input
              placeholder="Add a new task..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddTodo()}
            />
            <Button onClick={handleAddTodo} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Todo list */}
          <div className="space-y-2">
            {todos.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No tasks yet. Add one above!</p>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className={`flex items-center justify-between p-3 border rounded-lg transition-all duration-200 hover:bg-muted/50 ${
                    todo.completed ? "bg-green-500/5 border-green-500/20" : ""
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={(checked) => onTodoUpdate(todo.id, checked as boolean)}
                      className="data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
                    />
                    <span
                      className={`transition-all duration-200 ${
                        todo.completed ? "line-through text-muted-foreground" : ""
                      }`}
                    >
                      {todo.text}
                    </span>
                    {todo.completed && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onTodoDelete(todo.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
