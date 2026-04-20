function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className="card">
      <span
        onClick={() => onToggle(task.id)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {task.title}
      </span>

      <button className="delete" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskCard;