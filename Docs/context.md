# context.md

# Simple Todo Application

## Project Overview

Build a simple Todo application using React.js. The application should allow users to manage their daily tasks through a clean and responsive interface.

## Goal

Create a lightweight CRUD application where users can:

- Add new tasks
- View all tasks
- Mark tasks as completed
- Edit existing tasks
- Delete tasks

## Features

- Add a todo
- Edit a todo
- Delete a todo
- Toggle completed status
- Display completed and pending tasks
- Responsive UI

## Tech Stack

- React.js
- JavaScript (ES6+)
- CSS
- React Hooks (`useState`)

## Folder Structure

```
src/
├── components/
│   ├── TodoForm.jsx
│   ├── TodoItem.jsx
│   └── TodoList.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Data Model

```javascript
{
  id: number,
  text: string,
  completed: boolean
}
```

## Functional Requirements

1. Users can create a new todo.
2. Users can edit an existing todo.
3. Users can delete a todo.
4. Users can mark a todo as complete or incomplete.
5. Completed todos should have different styling.

## Non-Functional Requirements

- Keep the code simple and readable.
- Use reusable React components.
- Use functional components only.
- Manage state with React Hooks.
- No backend or database.
- No external state management library.

## Expected Outcome

A clean, beginner-friendly React Todo application demonstrating component-based architecture and basic state management.