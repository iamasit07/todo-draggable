import { useState } from "react"
import { TodoCard } from "./TodoCard.jsx"

export function KanbanColumn({ column, todos, onDrop, onDragOver, onDragStart, onDragEnd, onAddNew, draggedTodoId }) {
  const [isDragOver, setIsDragOver] = useState(false)

  const sortedTodos = [...todos].sort((a, b) => {
    const priorityOrder = { Urgent: 3, Medium: 2, Low: 1 }
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
    if (priorityDiff !== 0) return priorityDiff
    return b.createdAt.getTime() - a.createdAt.getTime()
  })

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
    onDragOver?.(e)
  }

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    onDrop?.(e, column.id)
  }

  const priorityCounts = todos.reduce(
    (acc, todo) => {
      acc[todo.priority]++
      return acc
    },
    { Urgent: 0, Medium: 0, Low: 0 },
  )

  return (
    <div
      className={`flex-1 rounded-lg p-4 transition-all bg-gray-50 border border-transparent ${isDragOver ? "border-dashed border-2 border-blue-300 bg-blue-50" : ""
        }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-gray-900">
            {column.title}
          </h2>
          {todos.length > 0 && (
            <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
              {todos.length}
            </span>
          )}
        </div>
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="5" cy="12" r="1" />
        </svg>
      </div>

      {todos.length > 0 && (
        <div className="flex items-center gap-1 mb-3">
          {priorityCounts.Urgent > 0 && (
            <span className="text-xs px-2 py-1 rounded font-medium bg-red-100 text-red-700">
              {priorityCounts.Urgent} Urgent
            </span>
          )}
          {priorityCounts.Medium > 0 && (
            <span className="text-xs px-2 py-1 rounded font-medium bg-orange-100 text-orange-700">
              {priorityCounts.Medium} Medium
            </span>
          )}
          {priorityCounts.Low > 0 && (
            <span className="text-xs px-2 py-1 rounded font-medium bg-green-100 text-green-700">
              {priorityCounts.Low} Low
            </span>
          )}
        </div>
      )}

      <div className="space-y-3">
        {sortedTodos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            isDragging={draggedTodoId === todo.id}
          />
        ))}

        <button
          className="w-full bg-gray-600 hover:bg-gray-700 text-white border border-gray-600 rounded-md px-4 py-2 text-sm font-medium cursor-pointer transition-all flex items-center justify-center gap-2"
          onClick={() => onAddNew?.(column.id)}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add new
        </button>
      </div>
    </div>
  )
}
