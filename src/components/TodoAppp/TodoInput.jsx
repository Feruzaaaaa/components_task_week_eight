import { useState } from "react";

export default function TodoInput({ onAdd }) {
    const [task, setTask] = useState("");

    return (
        <div>
            <input
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />
            <button
                onClick={() => {
                    if (task.trim()) {
                        onAdd(task);
                        setTask("");
                    }
                }}
            >
                Add
            </button>
        </div>
    );
}
