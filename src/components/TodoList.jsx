import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList(props) {
    const { todos } = props

    return (
        <ul className='main'>
            {todos.map((todo, todoIndex) => {
                return (
                    <TodoItem
                        {...props}
                        key={todoIndex}
                        index={todoIndex}
                        todo={todo}
                    >
                        <p>{todo.text}</p>
                    </TodoItem>
                )
            })}
        </ul>
    )
}
