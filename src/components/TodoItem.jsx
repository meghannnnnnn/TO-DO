import React from 'react'

export default function TodoItem(props) {
    const { children, handleDeleteTodo, handleToggleTodo, index, todo } = props

    // Check if task is overdue and not completed
    const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed

    return (
        <li className={`todoItem ${isOverdue ? 'overdue' : ''} ${todo.completed ? 'completed' : ''}`}>
            <div className='todoContent'>
                <input
                    type="checkbox"
                    className="checkbox-custom"
                    checked={todo.completed || false}
                    onChange={() => handleToggleTodo(index)}
                />
                <div className='meta'>
                    {children}
                    {todo.dueDate && (
                        <small className='date-text'>
                            <i className="fa-regular fa-clock"></i>
                            {new Date(todo.dueDate).toLocaleString()}
                            {isOverdue && <span>(Overdue)</span>}
                        </small>
                    )}
                </div>
            </div>
            <div className='actionsContainer'>
                <button onClick={() => {
                    handleDeleteTodo(index)
                }} title="Delete">
                    <i className="fa-solid fa-trash-can"></i>
                </button>
            </div>
        </li>
    )
}
