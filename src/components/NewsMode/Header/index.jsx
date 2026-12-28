import { useState } from "react";

import { MenuHorizontal, Filter } from "neetoicons";
import { Button, Typography } from "neetoui";
import { useTranslation } from "react-i18next";

import SearchBar from "./SearchBar";
import SourcesModal from "./SourcesModal";

import useStoreNews from "../../../stores/useStoreNews";

const NewsHeader = ({
  onFilterClick,
  onSearch,
  onSourcesChange,
  keyword = "",
}) => {
  const { t } = useTranslation();

  const [showSources, setShowSources] = useState(false);

  const sources = useStoreNews(state => state.sources);
  const setSources = useStoreNews(state => state.setSources);

  const handleSaveSources = updatedSources => {
    setSources(updatedSources);
    onSourcesChange?.(updatedSources);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Typography style="h1" weight="bold">
            {t("news.title")}
          </Typography>
          <Button
            icon={MenuHorizontal}
            size="medium"
            style="text"
            onClick={() => setShowSources(true)}
          />
          <Button
            icon={Filter}
            size="medium"
            style="text"
            onClick={onFilterClick}
          />
        </div>
        <SearchBar keyword={keyword} onSearch={onSearch} />
      </div>
      <SourcesModal
        isOpen={showSources}
        sources={sources}
        onClose={() => setShowSources(false)}
        onSave={handleSaveSources}
      />
    </>
  );
};

export default NewsHeader;
