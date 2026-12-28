import { Button, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

const CategoryOptions = ({ categories, onAddCategory }) => {
  const { t } = useTranslation();

  return (
    <div className="mt-1 max-h-48 overflow-y-auto rounded-md border border-gray-200 bg-white">
      {categories.map(category => (
        <Button
          className="block w-full px-3 py-2 text-left text-sm capitalize hover:bg-gray-100"
          key={category}
          style="link"
          type="button"
          onClick={() => onAddCategory(category)}
        >
          {category}
        </Button>
      ))}
      {categories.length === 0 && (
        <Typography className="p-3 text-gray-500" style="body2">
          {t("news.noCategories")}
        </Typography>
      )}
    </div>
  );
};

export default CategoryOptions;
