import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])

  function handleAddTodo(newTodo, dueDate) {
    const newTodoItem = {
      text: newTodo,
      dueDate: dueDate
    }
    const newTodoList = [...todos, newTodoItem]
    setTodos(newTodoList)
  }

  function handleDeleteTodo(index) {
    const newTodoList = todos.filter((todo, todoIndex) => {
      return todoIndex !== index
    })
    setTodos(newTodoList)
  }

  function handleToggleTodo(index) {
    const newTodoList = [...todos]
    newTodoList[index].completed = !newTodoList[index].completed
    setTodos(newTodoList)
  }

  return (
    <>
      <h1>To-Do List</h1>
      <TodoInput handleAddTodo={handleAddTodo} />
      <TodoList
        handleDeleteTodo={handleDeleteTodo}
        handleToggleTodo={handleToggleTodo}
        todos={todos}
      />
    </>
  )
}

export default App
