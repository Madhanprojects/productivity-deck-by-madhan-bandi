import { Button, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

const Data = ({ title, description, author, publishedAt, url }) => {
  const { t } = useTranslation();

  return (
    <div className="min-w-0 flex-1">
      <a
        className="text-lg font-semibold text-gray-900 hover:text-blue-600"
        href={url}
        rel="noreferrer"
        target="_blank"
      >
        <Typography style="h3">{title}</Typography>
      </a>
      <Typography className="mt-3 leading-6 text-gray-600" style="body2">
        {description || t("news.noDescription")}
      </Typography>
      <div className="mt-4 flex items-center gap-4">
        <Typography className="text-gray-500" style="body3">
          {author || t("news.unknownAuthor")}
        </Typography>
        {publishedAt && (
          <Typography className="text-gray-500" style="body3">
            {new Date(publishedAt).toLocaleDateString()}
          </Typography>
        )}
      </div>
      <div className="mt-3">
        <Button
          size="small"
          style="link"
          onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
        >
          {t("news.readMore")}
        </Button>
      </div>
    </div>
  );
};

export default Data;
