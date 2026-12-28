import * as Yup from "yup";

export const getValidationSchema = t =>
  Yup.object({
    keyword: Yup.string().max(500, t("news.keywordError")),
    publicationDate: Yup.date().nullable().typeError(t("news.dateError")),
  });
