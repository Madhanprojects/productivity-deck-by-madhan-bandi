import { Input } from "neetoui";

const EditTask = ({ title, handleSave, handleCancel, setTitle }) => (
  <Input
    autoFocus
    className="min-w-0 flex-1 rounded border px-2 py-1 text-sm"
    value={title}
    onChange={event => setTitle(event.target.value)}
    onKeyDown={event => {
      if (event.key === "Enter") handleSave();

      if (event.key === "Escape") handleCancel();
    }}
  />
);
export default EditTask;
