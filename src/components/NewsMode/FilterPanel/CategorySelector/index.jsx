import { useState } from "react";

import { Typography } from "neetoui";
import { useTranslation } from "react-i18next";

import CategoryOptions from "./CategoryOptions";
import CategorySearch from "./CategorySearcher";
import SelectedCategories from "./SelectedCategories";

import { CATEGORIES } from "../constants";

const CategorySelector = ({ categories, setFieldValue }) => {
  const [categorySearch, setCategorySearch] = useState("");
  const { t } = useTranslation();

  const availableCategories = CATEGORIES.filter(
    category =>
      category.includes(categorySearch.toLowerCase()) &&
      !categories.includes(category)
  );

  const handleAddCategory = category => {
    setFieldValue("categories", [...categories, category]);
    setCategorySearch("");
  };

  const handleRemoveCategory = category => {
    setFieldValue(
      "categories",
      categories.filter(item => item !== category)
    );
  };

  return (
    <div>
      <Typography className="mb-2" style="body2" weight="medium">
        {t("news.categories")}
      </Typography>
      <div className="min-h-11 flex flex-wrap items-center gap-2 rounded-md border border-gray-300 px-3 py-2 focus-within:border-blue-500">
        <SelectedCategories
          categories={categories}
          onRemoveCategory={handleRemoveCategory}
        />
        <CategorySearch value={categorySearch} onChange={setCategorySearch} />
      </div>
      {categorySearch && (
        <CategoryOptions
          categories={availableCategories}
          onAddCategory={handleAddCategory}
        />
      )}
    </div>
  );
};

export default CategorySelector;
