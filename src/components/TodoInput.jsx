import { useState } from 'react'

export default function TodoInput(props) {
    const { handleAddTodo } = props
    const [todoValue, setTodoValue] = useState('')
    const [dueDate, setDueDate] = useState('')

    return (
        <header>
            <input value={todoValue} onChange={(e) => {
                setTodoValue(e.target.value)
            }} placeholder="Enter todo..." />
            <input
                type="datetime-local"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={{ width: 'fit-content' }}
            />
            <button onClick={() => {
                handleAddTodo(todoValue, dueDate)
                setTodoValue('')
                setDueDate('')
            }}>Add</button>
        </header>
    )
}
