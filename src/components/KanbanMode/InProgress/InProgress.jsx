import { useState } from "react";

import { Droppable } from "@hello-pangea/dnd";
import { Button, Typography } from "neetoui";

import AddTask from "../AddTask";
import TaskCard from "../AddTask/TaskCard";

const InProgress = ({ tasks, onAddTask, onDeleteTask, onUpdateTask }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddTask = title => {
    onAddTask(title, "inProgress");
    setIsAdding(false);
  };

  return (
    <div className="flex h-full flex-col rounded-lg border p-4">
      <Typography className="mb-4 text-lg font-bold" style="h2">
        In Progress
      </Typography>
      <Droppable droppableId="inProgress">
        {provided => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="min-h-0 flex-1 overflow-y-auto"
          >
            {tasks.map((task, index) => (
              <TaskCard
                index={index}
                key={task.id}
                task={task}
                onDeleteTask={onDeleteTask}
                onUpdateTask={onUpdateTask}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      {isAdding && (
        <div className="mt-3 flex-shrink-0">
          <AddTask
            onAddTask={handleAddTask}
            onCancel={() => setIsAdding(false)}
          />
        </div>
      )}
      <div className="mt-4 flex-shrink-0">
        <Button
          className="py-3 text-xs text-gray-800 hover:text-blue-600"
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
