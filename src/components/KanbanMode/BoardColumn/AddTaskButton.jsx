import { Button } from "neetoui";
import { useTranslation } from "react-i18next";

const AddTaskButton = ({ isAdding, onClick }) => {
  const { t } = useTranslation();

  return (
    <div className="mt-4 flex-shrink-0">
      <Button
        className="py-3 text-xs text-gray-800 hover:text-blue-600"
        disabled={isAdding}
        style="secondary"
        type="button"
        onClick={onClick}
      >
        {t("tasks.addNewTask")} +
      </Button>
    </div>
  );
};

export default AddTaskButton;
