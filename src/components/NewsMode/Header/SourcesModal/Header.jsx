import { Modal, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

const ModalHeader = () => {
  const { t } = useTranslation();

  return (
    <Modal.Header>
      <Typography style="h3">{t("news.sources")}</Typography>
    </Modal.Header>
  );
};

export default ModalHeader;
