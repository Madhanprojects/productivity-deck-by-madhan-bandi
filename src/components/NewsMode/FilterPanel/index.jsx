import FilterForm from "./FilterForm";
import FilterHeader from "./Header";

const FilterPanel = ({
  onClose,
  onApplyFilters,
  onClearFilters,
  initialValues,
}) => (
  <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
    <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
      <div className="border-b border-gray-200 px-6 py-5">
        <FilterHeader onClose={onClose} />
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <FilterForm
          initialValues={initialValues}
          onApplyFilters={onApplyFilters}
          onClearFilters={onClearFilters}
          onClose={onClose}
        />
      </div>
    </div>
  </div>
);

export default FilterPanel;
