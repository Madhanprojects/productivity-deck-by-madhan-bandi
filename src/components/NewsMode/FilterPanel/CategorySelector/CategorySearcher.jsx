import { Input } from "neetoui";
import { useTranslation } from "react-i18next";

const CategorySearcher = ({ value, onChange }) => {
  const { t } = useTranslation();

  const handleKeyDown = event => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  };

  return (
    <Input
      className="min-w-24 outline-none flex-1 border-none bg-transparent text-sm"
      placeholder={t("news.searchCategories")}
      value={value}
      onChange={event => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
    />
  );
};

export default CategorySearcher;
