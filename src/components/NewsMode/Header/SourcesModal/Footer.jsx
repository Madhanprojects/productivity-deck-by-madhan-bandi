import { Button, Modal } from "neetoui";
import { useTranslation } from "react-i18next";

const ModalFooter = ({ onClose, onSave, isSaveDisabled }) => {
  const { t } = useTranslation();

  return (
    <Modal.Footer>
      <div className="flex justify-end gap-3">
        <Button
          label={t("common.cancel")}
          style="secondary"
          onClick={onClose}
        />
        <Button
          disabled={isSaveDisabled}
          label={t("common.save")}
          style="primary"
          onClick={onSave}
        />
      </div>
    </Modal.Footer>
  );
};

export default ModalFooter;
