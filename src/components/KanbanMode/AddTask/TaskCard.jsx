import { Button } from "neetoui";

const TaskCard = ({ task, onDeleteTask }) => {
  const isDone = task.status === "done";

  return (
    <div className="min-h-7 flex items-center justify-between rounded-md border border-gray-400 px-2 py-1 shadow-sm">
      <span
        className={`flex-1 text-xs ${
          isDone ? "text-gray-500 line-through" : "text-gray-900"
        }`}
      >
        {task.title}
      </span>
      <div className="flex items-center gap-2">
        <Button
          alt={`Delete ${task.title}`}
          className="cursor-pointer text-gray-500 hover:text-red-600"
          title="Delete task"
          onClick={() => onDeleteTask(task.id)}
        />
      </div>
    </div>
  );
};

export default TaskCard;
