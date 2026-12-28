import { useState } from "react";

import { NoData, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

import AddTaskButton from "./AddTaskButton";

import AddTask from "../AddTask";
import Drop from "../Drop";

const BoardColumn = ({
  title,
  type,
  tasks,
  onAddTask,
  onDeleteTask,
  onUpdateTask,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const { t } = useTranslation();

  const handleAddTask = title => {
    onAddTask(title, type);
    setIsAdding(false);
  };

  return (
    <div className="flex h-full flex-col rounded-lg border p-4">
      <Typography className="mb-4 text-lg font-bold" style="h2">
        {t(title)}
      </Typography>
      <div className="relative min-h-0 flex-1">
        <Drop
          tasks={tasks}
          type={type}
          onDeleteTask={onDeleteTask}
          onUpdateTask={onUpdateTask}
        />
        {tasks.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <NoData title={t("tasks.noTasks")} />
          </div>
        )}
      </div>
      {isAdding && (
        <div className="mt-3 flex-shrink-0">
          <AddTask
            onAddTask={handleAddTask}
            onCancel={() => setIsAdding(false)}
          />
        </div>
      )}
      <AddTaskButton isAdding={isAdding} onClick={() => setIsAdding(true)} />
    </div>
  );
};

export default BoardColumn;
