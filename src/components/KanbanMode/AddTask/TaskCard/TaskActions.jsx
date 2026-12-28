import EditButton from "./Edit/EditButton";
import EditDelete from "./Edit/EditDelete";

const TaskActions = ({
  task,
  isEditing,
  title,
  handleEdit,
  handleSave,
  handleCancel,
  onDeleteTask,
}) => (
  <div className="ml-2 flex shrink-0 items-center gap-1">
    {isEditing && (
      <EditButton
        handleCancel={handleCancel}
        handleSave={handleSave}
        title={title}
      />
    )}
    {!isEditing && (
      <EditDelete
        handleEdit={handleEdit}
        task={task}
        title={task.title}
        onDeleteTask={onDeleteTask}
      />
    )}
  </div>
);

export default TaskActions;
