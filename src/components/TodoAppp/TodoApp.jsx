import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export default function TodoApp() {
    const [todos, setTodos] = useState([]);

    const addTodo = (task) => setTodos([...todos, task]);

    const clear = () => setTodos([]);

    return (
        <div>
            <h2>Todo App</h2>
            <TodoInput onAdd={addTodo} />
            <TodoList todos={todos} />
            <button onClick={clear}>Clear all</button>
        </div>
    );
}
