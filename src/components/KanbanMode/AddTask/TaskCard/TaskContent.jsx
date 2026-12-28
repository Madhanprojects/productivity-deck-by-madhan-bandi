import { Reorder } from "neetoicons";

import { SIZE } from "./constants";
import EditTask from "./Edit/EditTask";

const TaskContent = ({
  task,
  isEditing,
  title,
  setTitle,
  handleSave,
  handleCancel,
  dragHandleProps,
}) => {
  const isDone = task.status === "done";

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <span
        {...dragHandleProps}
        className="cursor-grab flex shrink-0 items-center text-gray-500 hover:text-gray-800"
        title="Drag task"
      >
        <Reorder size={SIZE} />
      </span>
      {isEditing ? (
        <EditTask
          handleCancel={handleCancel}
          handleSave={handleSave}
          setTitle={setTitle}
          title={title}
        />
      ) : (
        <span
          className={`min-w-0 flex-1 break-words text-sm ${
            isDone ? "text-gray-500 line-through" : "text-gray-900"
          }`}
        >
          {task.title}
        </span>
      )}
    </div>
  );
};

export default TaskContent;
