import { Tag } from "neetoui";

const SelectedCategories = ({ categories, onRemoveCategory }) => (
  <>
    {categories.map(category => (
      <Tag
        key={category}
        label={category}
        onClose={() => onRemoveCategory(category)}
      />
    ))}
  </>
);

export default SelectedCategories;
