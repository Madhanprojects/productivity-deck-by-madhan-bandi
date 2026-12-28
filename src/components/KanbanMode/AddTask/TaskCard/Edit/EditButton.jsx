import { Button } from "neetoui";

const EditButton = ({ title = "", handleSave, handleCancel }) => (
  <>
    <Button disabled={!title.trim()} style="primary" onClick={handleSave}>
      Save
    </Button>
    <Button style="secondary" onClick={handleCancel}>
      Cancel
    </Button>
  </>
);

export default EditButton;
