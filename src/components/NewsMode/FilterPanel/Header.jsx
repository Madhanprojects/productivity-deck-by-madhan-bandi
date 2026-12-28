import { Close } from "neetoicons";
import { Button, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

const FilterHeader = ({ onClose }) => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between">
      <div>
        <Typography style="h2" weight="bold">
          {t("news.filters")}
        </Typography>
        <Typography className="mt-1 text-gray-500" style="body3">
          {t("news.filterDescription")}
        </Typography>
      </div>
      <Button icon={Close} size="medium" style="text" onClick={onClose} />
    </div>
  );
};

export default FilterHeader;
