import { useEffect, useState } from "react";

import { isEmpty } from "ramda";
import { useHistory, useLocation } from "react-router-dom";

import CategoryFilters from "./CategoryFilters";
import { DEFAULT_SOURCES, INITIAL_PAGE } from "./constants";
import FilterPanel from "./FilterPanel";
import NewsHeader from "./Header";
import NewsList from "./List";
import { PAGE_SIZE } from "./List/constants";
import { createEventHandlers } from "./utils";

import useNews from "../../hooks/reactQuery/useNews";
import useStoreNews from "../../stores/useStoreNews";

const NewsMode = () => {
  const [showFilters, setShowFilters] = useState(false);
  const history = useHistory();
  const location = useLocation();

  const sources = useStoreNews(state => state.sources);
  const setSources = useStoreNews(state => state.setSources);

  const searchParams = new URLSearchParams(location.search);
  const sourceParam = searchParams.get("sources");

  let selectedSources = sources;

  if (sourceParam) {
    selectedSources = sourceParam.split(",").map(id => {
      const savedSource = sources.find(source => source.id === id);

      return savedSource || { id, name: id };
    });
  } else if (isEmpty(sources)) {
    selectedSources = DEFAULT_SOURCES;
  }

  useEffect(() => {
    if (sourceParam) {
      setSources(selectedSources);
    }
  }, [sourceParam, selectedSources, setSources]);

  const filters = {
    keyword: searchParams.get("keyword") || "",
    categories:
      searchParams.get("categories")?.split(",").filter(Boolean) || [],
    publicationDate: searchParams.get("publicationDate") || "",
    page: Math.max(1, Number(searchParams.get("page")) || INITIAL_PAGE),
    sources: selectedSources,
  };

  const { data, isLoading, isFetching, error } = useNews(filters);

  const cappedTotalResults = Math.min(data?.totalResults || 0, 100);
  const maxPages = Math.ceil(cappedTotalResults / PAGE_SIZE);

  useEffect(() => {
    if (!isLoading && maxPages > 0 && filters.page > maxPages) {
      const params = new URLSearchParams(location.search);
      params.set("page", String(INITIAL_PAGE));

      history.replace({
        pathname: location.pathname,
        search: params.toString(),
      });
    }
  }, [
    filters.page,
    maxPages,
    isLoading,
    history,
    location.pathname,
    location.search,
  ]);

  const {
    handleApplyFilters,
    handleClearFilters,
    handlePageChange,
    handleSearch,
    handleSourcesChange,
    handleCategoryRemove,
    handleCategoryClear,
  } = createEventHandlers({ filters, history, location, setSources });

  return (
    <div className="flex h-screen min-w-0 flex-col overflow-hidden bg-white">
      <div className="z-30 shrink-0 border-b border-gray-200 bg-white px-6 py-5 shadow-sm">
        <NewsHeader
          keyword={filters.keyword}
          onFilterClick={() => setShowFilters(true)}
          onSearch={handleSearch}
          onSourcesChange={handleSourcesChange}
        />
        <CategoryFilters
          categories={filters.categories}
          onClear={handleCategoryClear}
          onRemove={handleCategoryRemove}
        />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">
        <NewsList
          articles={data?.articles || []}
          currentPage={filters.page}
          error={error}
          isFetching={isFetching}
          isLoading={isLoading}
          totalResults={data?.totalResults || 0}
          onPageChange={handlePageChange}
        />
      </div>
      {showFilters && (
        <FilterPanel
          initialValues={filters}
          onApplyFilters={handleApplyFilters}
          onClearFilters={handleClearFilters}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
};

export default NewsMode;
