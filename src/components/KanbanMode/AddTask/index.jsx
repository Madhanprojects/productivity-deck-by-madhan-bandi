import { useState } from "react";

import { Input, Button } from "neetoui";

const AddTask = ({ onAddTask, onCancel }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = event => {
    event.preventDefault();

    if (!title.trim()) return;

    onAddTask(title.trim());
    setTitle("");
  };

  return (
    <form
      className="min-h-7 flex items-center gap-2 rounded-md border border-gray-400 px-2 py-1 shadow-sm"
      onSubmit={handleSubmit}
    >
      <Input
        autoFocus
        className="outline-none min-w-0 flex-1 bg-transparent text-xs"
        placeholder="Enter task"
        type="text"
        value={title}
        onChange={event => setTitle(event.target.value)}
      />
      <Button
        className="text-xs text-blue-600 hover:text-blue-800 disabled:cursor-not-allowed disabled:text-gray-400"
        disabled={!title.trim()}
      >
        Add
      </Button>
      <Button
        className="text-xs text-gray-500 hover:text-red-500"
        style="secondary"
        onClick={onCancel}
      >
        ×
      </Button>
    </form>
  );
};

export default AddTask;
