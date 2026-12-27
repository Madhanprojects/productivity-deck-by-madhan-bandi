import { useState } from "react";

import { Button, Typography } from "neetoui";

import AddTask from "../AddTask";
import TaskCard from "../AddTask/TaskCard";

const InProgress = ({ tasks, onAddTask, onDeleteTask, onUpdateStatus }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddTask = title => {
    onAddTask(title, "inProgress");
    setIsAdding(false);
  };

  return (
    <div className="flex h-full flex-col rounded-lg border p-4">
      <Typography className="mb-4 text-lg font-bold" style="h1">
        In-Progress
      </Typography>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onDeleteTask={onDeleteTask}
            onUpdateStatus={onUpdateStatus}
          />
        ))}
        {isAdding && (
          <AddTask
            onAddTask={handleAddTask}
            onCancel={() => setIsAdding(false)}
          />
        )}
      </div>
      <div className="mt-4 flex-shrink-0">
        <Button
          className="mt-auto py-3 text-xs text-gray-800 hover:text-blue-600 disabled:cursor-not-allowed disabled:text-gray-400"
          disabled={isAdding}
          style="secondary"
          type="button"
          onClick={() => setIsAdding(true)}
        >
          Add new task +
        </Button>
      </div>
    </div>
  );
};

export default InProgress;
