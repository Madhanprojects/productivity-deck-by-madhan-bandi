import { Button, Input, Tag, Typography } from "neetoui";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";

import PageLoader from "../../../commons/PageLoader";

const ModalBody = ({
  selectedSources,
  sourceSearch,
  setSourceSearch,
  filteredSources,
  isLoading,
  error,
  onSourceSelect,
  onSourceRemove,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3">
      <div className="min-h-12 flex flex-wrap items-center gap-2 rounded-md border border-gray-300 p-3">
        {selectedSources.map(source => (
          <Tag
            key={source.id}
            label={source.name}
            onClose={() => onSourceRemove(source.id)}
          />
        ))}
        <div className="min-w-40 flex-1">
          <Input
            placeholder={t("news.searchSources")}
            value={sourceSearch}
            onChange={event => setSourceSearch(event.target.value)}
          />
        </div>
      </div>
      {sourceSearch && (
        <div className="max-h-48 overflow-y-auto rounded-md border border-gray-200">
          {isLoading && <PageLoader />}
          {error && (
            <Typography className="p-3 text-red-500" style="body2">
              {t("news.sourcesError")}
            </Typography>
          )}
          {!isLoading &&
            !error &&
            filteredSources.map(source => (
              <Button
                block
                key={source.id}
                label={source.name}
                style="text"
                onClick={() => onSourceSelect(source)}
              />
            ))}
          {!isLoading && !error && isEmpty(filteredSources) && (
            <Typography className="p-3 text-gray-500" style="body2">
              {t("news.noSources")}
            </Typography>
          )}
        </div>
      )}
    </div>
  );
};

export default ModalBody;
