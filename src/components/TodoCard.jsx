import { useState } from "react"
import { formatTimeAgo, formatDate } from "../utils/dateUtils.js"

export function TodoCard({ todo, onDragStart, onDragEnd, isDragging }) {
  const [isBeingDragged, setIsBeingDragged] = useState(false)
  const timeAgo = formatTimeAgo(todo.createdAt)
  const dateStr = formatDate(todo.createdAt)

  const handleDragStart = (e) => {
    setIsBeingDragged(true)
    onDragStart?.(e, todo)
  }

  const handleDragEnd = (e) => {
    setIsBeingDragged(false)
    onDragEnd?.(e)
  }

  return (
    <div
      className={`p-4 mb-3 bg-white border border-gray-200 rounded-lg cursor-move transition-all shadow-sm hover:shadow-md ${isBeingDragged || isDragging ? "opacity-50 rotate-2 scale-105" : ""
        }`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900">
          {todo.title}
        </h3>
        <p className="text-gray-600 text-sm">
          {todo.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-1 rounded text-xs font-medium text-white ${todo.priority === 'Low' ? 'bg-green-500' :
                  todo.priority === 'Medium' ? 'bg-orange-500' :
                    'bg-red-500'
                }`}
            >
              {todo.priority}
            </span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12,6 12,12 16,14" />
              </svg>
              {dateStr}
            </span>
          </div>
          <span className="text-xs text-gray-500">
            {timeAgo}
          </span>
        </div>
      </div>
    </div>
  )
}
