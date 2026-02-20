function TaskItem({
  task,
  isEditing,
  editingText,
  onToggle,
  onDelete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onEditTextChange
}) {
  // Handle keyboard shortcuts: Enter to save, Escape to cancel
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSaveEdit(task.id);
    } else if (e.key === 'Escape') {
      onCancelEdit();
    }
  };

  return (
    <div className="task-item">
      {isEditing ? (
        // Edit mode
        <div className="edit-section">
          <input
            type="text"
            className="edit-input"
            value={editingText}
            onChange={(e) => onEditTextChange(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <div className="edit-buttons">
            <button
              className="save-btn"
              onClick={() => onSaveEdit(task.id)}
            >
              Save
            </button>
            <button
              className="cancel-btn"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        // Normal view
        <>
          <div className="task-content">
            <input
              type="checkbox"
              className="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
            />
            <span className={`task-text ${task.completed ? 'completed' : ''}`}>
              {task.text}
            </span>
          </div>

          <div className="task-actions">
            <button
              className="edit-btn"
              onClick={() => onStartEdit(task.id, task.text)}
              disabled={task.completed}
            >
              Edit
            </button>
            <button
              className="delete-btn"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskItem;
