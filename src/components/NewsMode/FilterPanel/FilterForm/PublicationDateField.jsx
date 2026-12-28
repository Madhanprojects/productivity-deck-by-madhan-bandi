import { Field } from "formik";
import { Input, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

const PublicationDateField = () => {
  const { t } = useTranslation();

  return (
    <Field name="publicationDate">
      {({ field, meta }) => (
        <div>
          <Input {...field} label={t("news.publicationDate")} type="date" />
          {meta.touched && meta.error && (
            <Typography className="mt-1 text-red-500" style="body3">
              {meta.error}
            </Typography>
          )}
        </div>
      )}
    </Field>
  );
};

export default PublicationDateField;
