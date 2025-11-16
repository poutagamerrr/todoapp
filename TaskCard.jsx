import { useState } from 'react';

export default function TaskCard({ task, onDelete, onEdit, onToggle }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.description);

  const handleSave = () => {
    if (editValue.trim()) {
      onEdit(task.id, editValue);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditValue(task.description);
    setIsEditing(false);
  };

  return (
    <div className="task-card">
      <div className="task-checkbox">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => onToggle(task.id)}
          className="checkbox-input"
        />
      </div>
      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="task-edit-input"
            autoFocus
          />
        ) : (
          <p className={`task-description ${task.isDone ? 'completed' : ''}`}>
            {task.description}
          </p>
        )}
      </div>
      <div className="task-actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="btn btn-save"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="btn btn-cancel"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-edit"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="btn btn-delete"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
