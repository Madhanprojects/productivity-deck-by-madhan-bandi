import { Delete, Edit } from "neetoicons";
import { Button } from "neetoui";

const EditDelete = ({ handleEdit, onDeleteTask, task }) => (
  <>
    <Button
      alt={`Edit ${task.title}`}
      icon={Edit}
      style="secondary"
      title="Edit task"
      onClick={handleEdit}
    />
    <Button
      alt={`Delete ${task.title}`}
      className="cursor-pointer bg-white text-gray-500 hover:text-red-600"
      icon={Delete}
      style="danger-text"
      title="Delete task"
      onClick={() => onDeleteTask(task.id)}
    />
  </>
);

export default EditDelete;
