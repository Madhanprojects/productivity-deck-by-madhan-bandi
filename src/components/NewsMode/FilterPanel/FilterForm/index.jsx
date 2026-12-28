import { Formik } from "formik";
import { useTranslation } from "react-i18next";

import FilterFields from "./FilterFields";
import { getValidationSchema } from "./validationSchema";

const FilterForm = ({
  initialValues,
  onApplyFilters,
  onClearFilters,
  onClose,
}) => {
  const { t } = useTranslation();

  const handleSubmit = async (values, actions) => {
    await onApplyFilters(values);
    actions.setSubmitting(false);
    onClose();
  };

  return (
    <Formik
      enableReinitialize
      validationSchema={getValidationSchema(t)}
      initialValues={{
        keyword: initialValues?.keyword || "",
        categories: initialValues?.categories || [],
        publicationDate: initialValues?.publicationDate || "",
      }}
      onSubmit={handleSubmit}
    >
      {({ values, setFieldValue, resetForm }) => (
        <FilterFields
          resetForm={resetForm}
          setFieldValue={setFieldValue}
          values={values}
          onClearFilters={onClearFilters}
        />
      )}
    </Formik>
  );
};

export default FilterForm;
