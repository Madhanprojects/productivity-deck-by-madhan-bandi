import { Field, FieldArray, Form, Formik } from "formik";
import { Button, Input, Tag } from "neetoui";
import * as Yup from "yup";

const validationSchema = Yup.object({
  keyword: Yup.string().max(500, "Maximum 500 characters allowed"),
  publicationDate: Yup.date()
    .nullable()
    .typeError("Enter a valid publication date"),
});

const FilterPanel = ({ onClose, onApplyFilters, onClearFilters }) => {
  const handleSubmit = async (values, actions) => {
    await onApplyFilters(values);
    actions.setSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-30">
      <div className="h-full w-full max-w-sm overflow-y-auto bg-white p-6 shadow-xl">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Filters</h2>
          <Button label="×" style="text" type="button" onClick={onClose} />
        </div>
        <Formik
          validationSchema={validationSchema}
          initialValues={{
            keyword: "",
            categoryInput: "",
            categories: [],
            publicationDate: "",
          }}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, resetForm }) => (
            <Form className="space-y-7">
              {/* Keyword */}
              <Field name="keyword">
                {({ field, meta }) => (
                  <div>
                    <Input
                      {...field}
                      label="Keyword or phrase"
                      placeholder="Search news..."
                    />
                    {meta.touched && meta.error && (
                      <p className="mt-1 text-xs text-red-500">{meta.error}</p>
                    )}
                  </div>
                )}
              </Field>
              <div>
                <Field name="categoryInput">
                  {({ field }) => (
                    <Input
                      {...field}
                      label="Category"
                      placeholder="Enter a category"
                    />
                  )}
                </Field>
                <Button
                  label="Add"
                  style="secondary"
                  type="button"
                  onClick={() => {
                    const category = values.categoryInput.trim().toLowerCase();

                    if (category && !values.categories.includes(category)) {
                      setFieldValue("categories", [
                        ...values.categories,
                        category,
                      ]);
                      setFieldValue("categoryInput", "");
                    }
                  }}
                />
                <FieldArray name="categories">
                  {({ remove }) => (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {values.categories.map((category, index) => (
                        <Tag key={category} label={category}>
                          <Button
                            label="×"
                            style="text"
                            type="button"
                            onClick={() => remove(index)}
                          />
                        </Tag>
                      ))}
                    </div>
                  )}
                </FieldArray>
              </div>
              <Field name="publicationDate">
                {({ field, meta }) => (
                  <div>
                    <Input {...field} label="Publication date" type="date" />
                    {meta.touched && meta.error && (
                      <p className="mt-1 text-xs text-red-500">{meta.error}</p>
                    )}
                  </div>
                )}
              </Field>
              <div className="flex gap-3 border-t pt-5">
                <Button
                  label="Clear"
                  style="secondary"
                  type="button"
                  onClick={() => {
                    resetForm();
                    onClearFilters();
                  }}
                />
                <Button label="Apply Filters" style="primary" type="submit" />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default FilterPanel;
