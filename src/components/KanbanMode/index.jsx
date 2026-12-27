import { useState } from "react";

import { Typography } from "neetoui";

import Done from "./Done/Done";
import InProgress from "./InProgress/InProgress";
import ToDo from "./ToDo/ToDo";

const INITIAL_TASKS = [];

const KanbanMode = () => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const addTask = (title, status) => {
    setTasks(previousTasks => [
      ...previousTasks,
      {
        id: Date.now(),
        title,
        status,
      },
    ]);
  };

  const deleteTask = id => {
    setTasks(previousTasks => previousTasks.filter(task => task.id !== id));
  };

  const updateTaskStatus = (id, status) => {
    setTasks(previousTasks =>
      previousTasks.map(task => (task.id === id ? { ...task, status } : task))
    );
  };

  return (
    <div className="flex h-screen flex-col bg-white p-6 font-sans">
      <Typography className="mb-5 text-2xl font-bold" style="h1">
        Kanban mode
      </Typography>
      <div className="flex min-h-0 flex-1 flex-row gap-6">
        <div className="min-h-0 min-w-0 flex-1">
          <ToDo
            tasks={tasks.filter(task => task.status === "todo")}
            onAddTask={addTask}
            onDeleteTask={deleteTask}
            onUpdateStatus={updateTaskStatus}
          />
        </div>
        <div className="min-h-0 min-w-0 flex-1">
          <InProgress
            tasks={tasks.filter(task => task.status === "inProgress")}
            onAddTask={addTask}
            onDeleteTask={deleteTask}
            onUpdateStatus={updateTaskStatus}
          />
        </div>
        <div className="min-h-0 min-w-0 flex-1">
          <Done
            tasks={tasks.filter(task => task.status === "done")}
            onAddTask={addTask}
            onDeleteTask={deleteTask}
            onUpdateStatus={updateTaskStatus}
          />
        </div>
      </div>
    </div>
  );
};
export default KanbanMode;
