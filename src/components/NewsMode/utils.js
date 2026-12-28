import { isEmpty } from "ramda";

import { INITIAL_PAGE } from "./constants";

export const updateURL = ({ updatedFilters, history, location }) => {
  const params = new URLSearchParams();

  if (updatedFilters.keyword) {
    params.set("keyword", updatedFilters.keyword);
  }

  if (!isEmpty(updatedFilters.categories || [])) {
    params.set("categories", updatedFilters.categories.join(","));
  }

  if (updatedFilters.publicationDate) {
    params.set("publicationDate", updatedFilters.publicationDate);
  }

  if (!isEmpty(updatedFilters.sources || [])) {
    params.set(
      "sources",
      updatedFilters.sources.map(source => source.id).join(",")
    );
  }

  params.set("page", updatedFilters.page || INITIAL_PAGE);

  history.push({
    pathname: location.pathname,
    search: params.toString(),
  });
};

export const createEventHandlers = ({
  filters,
  history,
  location,
  setSources,
}) => {
  const syncURL = updatedFilters =>
    updateURL({ updatedFilters, history, location });

  return {
    handleApplyFilters: values =>
      syncURL({ ...filters, ...values, page: INITIAL_PAGE }),

    handleClearFilters: () =>
      syncURL({
        ...filters,
        keyword: "",
        categories: [],
        publicationDate: "",
        page: INITIAL_PAGE,
      }),

    handlePageChange: page => syncURL({ ...filters, page }),

    handleSearch: keyword => {
      if (keyword === filters.keyword) return;
      syncURL({ ...filters, keyword, page: INITIAL_PAGE });
    },

    handleSourcesChange: updatedSources => {
      setSources(updatedSources);
      syncURL({ ...filters, sources: updatedSources, page: INITIAL_PAGE });
    },

    handleCategoryRemove: category =>
      syncURL({
        ...filters,
        categories: filters.categories.filter(item => item !== category),
        page: INITIAL_PAGE,
      }),

    handleCategoryClear: () =>
      syncURL({ ...filters, categories: [], page: INITIAL_PAGE }),
  };
};
