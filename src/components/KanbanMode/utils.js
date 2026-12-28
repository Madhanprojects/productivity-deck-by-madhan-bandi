export const addTask = (tasks, title, status) => [
  ...tasks,
  {
    id: Date.now(),
    title,
    status,
  },
];

export const deleteTask = (tasks, id) => tasks.filter(task => task.id !== id);

export const updateTask = (tasks, id, title) =>
  tasks.map(task => (task.id === id ? { ...task, title } : task));

export const updateTaskStatus = (tasks, id, status) =>
  tasks.map(task => (task.id === id ? { ...task, status } : task));

export const handleDragEnd = (result, tasks) => {
  const { source, destination } = result;

  if (!destination) return tasks;

  if (
    source.droppableId === destination.droppableId &&
    source.index === destination.index
  ) {
    return tasks;
  }

  const columns = {
    todo: tasks.filter(task => task.status === "todo"),
    inProgress: tasks.filter(task => task.status === "inProgress"),
    done: tasks.filter(task => task.status === "done"),
  };

  const sourceTasks = [...columns[source.droppableId]];
  const destinationTasks =
    source.droppableId === destination.droppableId
      ? sourceTasks
      : [...columns[destination.droppableId]];

  const [movedTask] = sourceTasks.splice(source.index, 1);

  if (!movedTask) return tasks;

  destinationTasks.splice(destination.index, 0, {
    ...movedTask,
    status: destination.droppableId,
  });

  columns[source.droppableId] = sourceTasks;
  columns[destination.droppableId] = destinationTasks;

  return [...columns.todo, ...columns.inProgress, ...columns.done];
};
