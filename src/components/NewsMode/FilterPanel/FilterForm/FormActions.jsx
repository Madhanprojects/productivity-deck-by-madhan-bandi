import { Button } from "neetoui";
import { useTranslation } from "react-i18next";

const FormActions = ({ resetForm, onClearFilters }) => {
  const { t } = useTranslation();

  const handleClear = () => {
    resetForm({
      values: {
        keyword: "",
        categories: [],
        publicationDate: "",
      },
    });

    onClearFilters();
  };

  return (
    <div className="flex gap-3 border-t border-gray-200 pt-6">
      <Button
        label={t("common.clear")}
        style="secondary"
        type="button"
        onClick={handleClear}
      />
      <Button label={t("news.applyFilters")} style="primary" type="submit" />
    </div>
  );
};

export default FormActions;
