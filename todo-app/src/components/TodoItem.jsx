import { useState } from 'react'

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  const handleSave = (e) => {
    e.preventDefault()
    const trimmed = draft.trim()
    if (trimmed) {
      onEdit(todo.id, trimmed)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setDraft(todo.text)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <form className="edit-form" onSubmit={handleSave}>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Edit todo"
            autoFocus
          />
          <button type="submit">Save</button>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-text">{todo.text}</span>
      </label>
      <div className="actions">
        <button type="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button type="button" className="delete" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
