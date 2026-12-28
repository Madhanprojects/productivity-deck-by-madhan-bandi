import { Form } from "formik";

import FormActions from "./FormActions";
import KeywordField from "./KeywordField";
import PublicationDateField from "./PublicationDateField";

import CategorySelector from "../CategorySelector";

const FilterFields = ({ values, setFieldValue, resetForm, onClearFilters }) => (
  <Form className="space-y-7">
    <KeywordField />
    <CategorySelector
      categories={values.categories}
      setFieldValue={setFieldValue}
    />
    <PublicationDateField />
    <FormActions resetForm={resetForm} onClearFilters={onClearFilters} />
  </Form>
);

export default FilterFields;
