import { useState } from "react";

import { Button, Input } from "neetoui";
import { useTranslation } from "react-i18next";

const AddTask = ({ onAddTask, onCancel }) => {
  const [title, setTitle] = useState("");
  const { t } = useTranslation();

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
        className="min-w-0 flex-1 bg-transparent text-xs"
        placeholder={t("tasks.enterTask")}
        type="text"
        value={title}
        onChange={event => setTitle(event.target.value)}
      />
      <Button
        disabled={!title.trim()}
        size="small"
        style="primary"
        type="submit"
      >
        {t("common.add")}
      </Button>
      <Button size="small" style="secondary" type="button" onClick={onCancel}>
        {t("common.cancel")}
      </Button>
    </form>
  );
};

export default AddTask;
