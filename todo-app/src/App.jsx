import { useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    setTodos((prev) => [...prev, { id: Date.now(), text, completed: false }])
  }

  const editTodo = (id, text) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const pending = todos.filter((todo) => !todo.completed)
  const completed = todos.filter((todo) => todo.completed)

  return (
    <div className="app">
      <h1>Todo App</h1>
      <TodoForm onAdd={addTodo} />

      <section>
        <h2>Pending ({pending.length})</h2>
        <TodoList
          todos={pending}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
          emptyMessage="Nothing pending. Add a task above!"
        />
      </section>

      <section>
        <h2>Completed ({completed.length})</h2>
        <TodoList
          todos={completed}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
          emptyMessage="No completed tasks yet."
        />
      </section>
    </div>
  )
}

export default App
