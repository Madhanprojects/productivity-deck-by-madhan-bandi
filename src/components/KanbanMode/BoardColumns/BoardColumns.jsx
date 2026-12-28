import Done from "../Done/Done";
import InProgress from "../InProgress/InProgress";
import ToDo from "../ToDo/ToDo";

const columns = [
  { Component: ToDo, status: "todo" },
  { Component: InProgress, status: "inProgress" },
  { Component: Done, status: "done" },
];

const BoardColumns = ({
  tasks,
  handleAddTask,
  handleDeleteTask,
  handleUpdateTask,
  handleUpdateTaskStatus,
}) => (
  <div className="flex min-h-0 flex-1 flex-row gap-6">
    {columns.map(({ Component, status }) => (
      <div className="min-h-0 min-w-0 flex-1" key={status}>
        <Component
          tasks={tasks.filter(task => task.status === status)}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onUpdateStatus={handleUpdateTaskStatus}
          onUpdateTask={handleUpdateTask}
        />
      </div>
    ))}
  </div>
);

export default BoardColumns;
