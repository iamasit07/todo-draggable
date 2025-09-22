import { useState, useEffect } from "react"
import { KanbanColumn } from "./components/KanbanColumn.jsx"
import { AddTodoDialog } from "./components/AddTodoDialog.jsx"
import { EmptyState } from "./components/EmptyState.jsx"
import { COLUMNS } from "./constants"
import { storage, generateId } from "./utils/dataUtils"
import "./App.css"

function App() {
  const [todos, setTodos] = useState([])
  const [draggedTodo, setDraggedTodo] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [addTodoDialog, setAddTodoDialog] = useState({
    open: false,
    columnId: "",
  })

  // Load todos from storage on component mount
  useEffect(() => {
    try {
      const loadedTodos = storage.getTodos()
      setTodos(loadedTodos)
    } catch (error) {
      console.error('Failed to load todos:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Save todos to storage whenever todos change
  useEffect(() => {
    if (todos.length > 0) {
      storage.saveTodos(todos)
    }
  }, [todos])

  const handleDragStart = (e, todo) => {
    setDraggedTodo(todo)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", todo.id)
  }

  const handleDragEnd = () => {
    setDraggedTodo(null)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e, columnId) => {
    e.preventDefault()
    if (!draggedTodo) return

    if (draggedTodo.column !== columnId) {
      setTodos((prevTodos) =>
        prevTodos.map((todo) => (todo.id === draggedTodo.id ? { ...todo, column: columnId } : todo)),
      )
    }
    setDraggedTodo(null)
  }

  const handleAddNew = (columnId) => {
    setAddTodoDialog({ open: true, columnId })
  }

  const handleAddTodo = (newTodo) => {
    const todo = {
      ...newTodo,
      id: generateId(),
      createdAt: new Date(),
    }
    setTodos((prevTodos) => [...prevTodos, todo])
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-64">
            <div className="text-gray-500">Loading...</div>
          </div>
        ) : todos.length === 0 ? (
          <EmptyState onAddNew={handleAddNew} columnId="todo" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLUMNS.map((column) => {
              const columnTodos = todos.filter((todo) => todo.column === column.id)
              return (
                <KanbanColumn
                  key={column.id}
                  column={column}
                  todos={columnTodos}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onAddNew={handleAddNew}
                  draggedTodoId={draggedTodo?.id || null}
                />
              )
            })}
          </div>
        )}

        <AddTodoDialog
          open={addTodoDialog.open}
          onOpenChange={(open) => setAddTodoDialog({ ...addTodoDialog, open })}
          onAddTodo={handleAddTodo}
          columnId={addTodoDialog.columnId}
        />
      </div>
    </div>
  )
}

export default App
