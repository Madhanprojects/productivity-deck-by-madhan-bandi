import { useState } from "react";

import { Draggable } from "@hello-pangea/dnd";

import TaskActions from "./TaskActions";
import TaskContent from "./TaskContent";

const TaskCard = ({ task, onDeleteTask, onUpdateTask, index }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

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
          className="mb-3 flex min-w-0 items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm"
        >
          <TaskContent
            dragHandleProps={provided.dragHandleProps}
            handleCancel={handleCancel}
            handleSave={handleSave}
            isEditing={isEditing}
            setTitle={setTitle}
            task={task}
            title={title}
          />
          <TaskActions
            handleCancel={handleCancel}
            handleEdit={handleEdit}
            handleSave={handleSave}
            isEditing={isEditing}
            task={task}
            title={title}
            onDeleteTask={onDeleteTask}
          />
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
