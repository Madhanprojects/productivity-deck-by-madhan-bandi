import { Field } from "formik";
import { Input, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

const KeywordField = () => {
  const { t } = useTranslation();

  return (
    <Field name="keyword">
      {({ field, meta }) => (
        <div>
          <Input
            {...field}
            label={t("news.keyword")}
            placeholder={t("news.keywordPlaceholder")}
          />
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

export default KeywordField;
