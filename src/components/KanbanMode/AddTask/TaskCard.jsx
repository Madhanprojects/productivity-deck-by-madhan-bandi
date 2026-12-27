import { useState } from "react";

import { Draggable } from "@hello-pangea/dnd";
import { Reorder, Delete, Edit } from "neetoicons";
import { Button } from "neetoui";

const TaskCard = ({ task, onDeleteTask, onUpdateTask, index }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const isDone = task.status === "done";

  const handleEdit = () => {
    setTitle(task.title);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!title.trim()) return;

    onUpdateTask(task.id, title.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title);
    setIsEditing(false);
  };

  return (
    <Draggable draggableId={String(task.id)} index={index}>
      {provided => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className="mb-3 flex items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span
              {...provided.dragHandleProps}
              className="cursor-grab flex items-center text-gray-500 hover:text-gray-800"
              title="Drag task"
            >
              <Reorder size={18} />
            </span>
            {isEditing ? (
              <input
                autoFocus
                className="min-w-0 flex-1 rounded border px-2 py-1 text-sm"
                value={title}
                onChange={event => setTitle(event.target.value)}
                onKeyDown={event => {
                  if (event.key === "Enter") {
                    handleSave();
                  }

                  if (event.key === "Escape") {
                    handleCancel();
                  }
                }}
              />
            ) : (
              <span
                className={`flex-1 text-sm ${
                  isDone ? "text-gray-500 line-through" : "text-gray-900"
                }`}
              >
                {task.title}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {isEditing ? (
              <>
                <Button
                  disabled={!title.trim()}
                  style="primary"
                  onClick={handleSave}
                >
                  Save
                </Button>
                <Button style="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Button
                  alt={`Edit ${task.title}`}
                  icon={Edit}
                  style="secondary"
                  title="Edit task"
                  onClick={handleEdit}
                />
                <Button
                  alt={`Delete ${task.title}`}
                  className="cursor-pointer bg-white text-gray-500 hover:text-red-600"
                  icon={Delete}
                  style="danger-text"
                  title="Delete task"
                  onClick={() => onDeleteTask(task.id)}
                />
              </>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
