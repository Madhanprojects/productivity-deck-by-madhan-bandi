import { Droppable } from "@hello-pangea/dnd";

import TaskCard from "./AddTask/TaskCard";

const Drop = ({ tasks, onDeleteTask, onUpdateTask, type }) => (
  <Droppable droppableId={type}>
    {(provided, snapshot) => (
      <div
        ref={provided.innerRef}
        {...provided.droppableProps}
        className={`min-h-full flex-1 rounded-md ${
          snapshot.isDraggingOver ? "bg-blue-50" : ""
        }`}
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
);

export default Drop;
