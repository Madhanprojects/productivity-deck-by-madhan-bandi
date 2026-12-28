import { Button, Tag } from "neetoui";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";

const CategoryFilters = ({ categories, onRemove, onClear }) => {
  const { t } = useTranslation();

  if (isEmpty(categories)) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {categories.map(category => (
        <Tag
          key={category}
          label={category}
          onClose={() => onRemove(category)}
        />
      ))}
      <Button
        label={t("common.clear")}
        size="small"
        style="text"
        onClick={onClear}
      />
    </div>
  );
};

export default CategoryFilters;
