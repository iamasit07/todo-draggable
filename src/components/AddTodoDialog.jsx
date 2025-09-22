import { useState } from "react"
import { PRIORITIES, DEFAULT_PRIORITY } from "../constants.js"
import { validateTodo } from "../utils/dataUtils.js"

export function AddTodoDialog({ open, onOpenChange, onAddTodo, columnId }) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState(DEFAULT_PRIORITY)
  const [errors, setErrors] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()

    const todoData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      column: columnId,
    }

    const validation = validateTodo(todoData)

    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    onAddTodo(todoData)
    handleReset()
  }

  const handleReset = () => {
    setTitle("")
    setDescription("")
    setPriority(DEFAULT_PRIORITY)
    setErrors([])
    onOpenChange(false)
  }

  const handleCancel = () => {
    handleReset()
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleCancel()
        }
      }}
    >
      <div className="bg-white rounded-lg p-6 w-11/12 max-w-md shadow-xl">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900 m-0">Add New Todo</h2>
          <p className="text-sm text-gray-600 mt-2 mb-0">
            Create a new todo item. Fill in the details below.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {errors.length > 0 && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              {errors.map((error, index) => (
                <p key={index} className="text-sm text-red-600 mb-1 last:mb-0">
                  {error}
                </p>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-4 mb-6">
            <div className="space-y-2">
              <label htmlFor="title" className="block text-sm font-medium text-gray-900">
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter todo title..."
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-900">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter todo description..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white min-h-20 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="priority" className="block text-sm font-medium text-gray-900">
                Priority
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {PRIORITIES.map((priorityOption) => (
                  <option key={priorityOption.value} value={priorityOption.value}>
                    {priorityOption.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button type="button" onClick={handleCancel} className="px-4 py-2 border border-gray-300 rounded-md bg-transparent text-gray-700 text-sm font-medium cursor-pointer transition-all hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              Add Todo
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
