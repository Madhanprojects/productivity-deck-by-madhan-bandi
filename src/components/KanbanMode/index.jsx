import { useState } from "react";

import { DragDropContext } from "@hello-pangea/dnd";
import { Typography } from "neetoui";
import { useTranslation } from "react-i18next";

import BoardColumns from "./BoardColumns";
import {
  addTask,
  deleteTask,
  updateTask,
  updateTaskStatus,
  handleDragEnd,
} from "./utils";

const KanbanMode = () => {
  const [tasks, setTasks] = useState([]);
  const { t } = useTranslation();

  const handleAddTask = (title, status) =>
    setTasks(previousTasks => addTask(previousTasks, title, status));

  const handleDeleteTask = id =>
    setTasks(previousTasks => deleteTask(previousTasks, id));

  const handleUpdateTask = (id, title) =>
    setTasks(previousTasks => updateTask(previousTasks, id, title));

  const handleUpdateTaskStatus = (id, status) =>
    setTasks(previousTasks => updateTaskStatus(previousTasks, id, status));

  const onDragEnd = result =>
    setTasks(previousTasks => handleDragEnd(result, previousTasks));

  return (
    <div className="flex h-screen flex-col bg-white p-6 font-sans">
      <Typography className="mb-5 text-2xl font-bold" style="h1">
        {t("kanban.title")}
      </Typography>
      <DragDropContext onDragEnd={onDragEnd}>
        <BoardColumns
          handleAddTask={handleAddTask}
          handleDeleteTask={handleDeleteTask}
          handleUpdateTask={handleUpdateTask}
          handleUpdateTaskStatus={handleUpdateTaskStatus}
          tasks={tasks}
        />
      </DragDropContext>
    </div>
  );
};

export default KanbanMode;
