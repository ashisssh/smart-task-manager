import { useDispatch, useSelector } from "react-redux";
import { addTask, deleteTask, toggleTask } from "../features/tasks/taskSlice";
import { useState } from "react";

function Dashboard() {
  const dispatch = useDispatch();

  // SAFE selector
  const tasks = useSelector((state) => state.tasks?.tasks || []);

  const [input, setInput] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task Manager 🚀</h2>

      {/* Add Task */}
      <input
        placeholder="Add task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={() => {
          if (!input.trim()) return;
          dispatch(addTask(input));
          setInput("");
        }}
      >
        Add
      </button>

      {/* Tasks */}
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} style={{ marginTop: "10px" }}>
            <span
              onClick={() => dispatch(toggleTask(task.id))}
              style={{
                cursor: "pointer",
                textDecoration: task.completed ? "line-through" : "none",
                marginRight: "10px",
              }}
            >
              {task.title}
            </span>

            <button onClick={() => dispatch(deleteTask(task.id))}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;